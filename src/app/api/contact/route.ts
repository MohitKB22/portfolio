import { NextResponse } from 'next/server';
import { contactFormSchema } from '@/data/schema';
import { portfolio } from '@/data';
import { deliverContactMessage } from '@/lib/contact-delivery';
import {
  MIN_FILL_MS,
  isDuplicate,
  isRateLimited,
  messageFingerprint,
  recordSent,
} from '@/lib/contact-guard';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Contact form endpoint.
 *
 * Returns 200 only after the email provider confirms delivery. Every other
 * outcome has its own status and a message the form shows as-is:
 *   400 invalid JSON or submitted too fast · 403 foreign origin
 *   409 duplicate of a message sent in the last 10 minutes
 *   422 validation errors (per field) · 429 rate limited
 *   502 the provider rejected or did not answer · 503 delivery not configured
 *
 * See `lib/contact-guard.ts` for the rate limit and duplicate detection.
 */

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

function isForeignOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

function mailtoFallback(subject?: string) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${portfolio.profile.email}${query}`;
}

export async function POST(request: Request) {
  if (isForeignOrigin(request)) {
    return NextResponse.json(
      { error: 'This form only accepts messages sent from this site.' },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'The request was not valid JSON.' }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    const { fieldErrors } = parsed.error.flatten();
    // A filled honeypot means a bot: accept quietly and drop the message.
    if (fieldErrors.honeypot) return NextResponse.json({ ok: true });
    return NextResponse.json(
      { error: 'Some fields need attention.', issues: fieldErrors },
      { status: 422 },
    );
  }

  const { name, email, subject, message, startedAt } = parsed.data;
  const now = Date.now();

  if (startedAt && now - startedAt < MIN_FILL_MS) {
    return NextResponse.json(
      { error: 'That was sent faster than a person can type. Wait a moment and send it again.' },
      { status: 400 },
    );
  }

  const ip = clientIp(request);
  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      {
        error:
          'Too many messages from this connection. Try again in a few minutes, or email me directly.',
        mailto: mailtoFallback(subject),
      },
      { status: 429 },
    );
  }

  const fingerprint = messageFingerprint(email, subject, message);
  if (isDuplicate(fingerprint, now)) {
    return NextResponse.json(
      { error: 'This message was already sent a few minutes ago, so it was not sent again.' },
      { status: 409 },
    );
  }

  const result = await deliverContactMessage(
    { name, email, subject, message },
    portfolio.profile.email,
  );

  if (!result.ok) {
    if (result.reason === 'not_configured') {
      return NextResponse.json(
        {
          error:
            'The contact form is not connected to an email service yet. Email me directly instead.',
          mailto: mailtoFallback(subject),
        },
        { status: 503 },
      );
    }
    return NextResponse.json(
      {
        error:
          'The email service did not accept the message, so it was not sent. Try again, or email me directly.',
        mailto: mailtoFallback(subject),
      },
      { status: 502 },
    );
  }

  recordSent(ip, fingerprint, now);

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ error: 'Use POST to send a message.' }, { status: 405 });
}
