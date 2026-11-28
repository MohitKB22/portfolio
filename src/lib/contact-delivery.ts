/**
 * Server-side email delivery for the contact form. Imported only by the
 * `/api/contact` route handler, so none of it is bundled for the browser.
 *
 * Secrets never reach the browser: every variable read here is server-only (no
 * NEXT_PUBLIC_ prefix). Two providers are supported, chosen by which variables
 * are set:
 *
 *   1. Resend      RESEND_API_KEY (+ optional CONTACT_FROM_EMAIL)
 *   2. EmailJS     EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY
 *                  (+ EMAILJS_PRIVATE_KEY when "Use Private Key" is enabled)
 *
 * Messages go to CONTACT_TO_EMAIL, or to the profile email when it is unset.
 * A delivery only counts as sent when the provider answers with success.
 */

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type DeliveryResult =
  | { ok: true; provider: 'resend' | 'emailjs'; id?: string }
  | { ok: false; reason: 'not_configured' }
  | { ok: false; reason: 'provider_error'; provider: 'resend' | 'emailjs'; status?: number };

const TIMEOUT_MS = 10_000;

function env(name: string): string {
  return (process.env[name] ?? '').trim();
}

export function configuredProvider(): 'resend' | 'emailjs' | null {
  if (env('RESEND_API_KEY')) return 'resend';
  const emailjsReady =
    (env('EMAILJS_SERVICE_ID') || env('NEXT_PUBLIC_EMAILJS_SERVICE_ID')) &&
    (env('EMAILJS_TEMPLATE_ID') || env('NEXT_PUBLIC_EMAILJS_TEMPLATE_ID')) &&
    (env('EMAILJS_PUBLIC_KEY') || env('NEXT_PUBLIC_EMAILJS_PUBLIC_KEY'));
  return emailjsReady ? 'emailjs' : null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Strips CR/LF so user input can never add headers to the outgoing mail. */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

async function postWithTimeout(url: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: 'no-store' });
  } finally {
    clearTimeout(timer);
  }
}

async function sendWithResend(message: ContactMessage, to: string): Promise<DeliveryResult> {
  const from = env('CONTACT_FROM_EMAIL') || 'Portfolio contact form <onboarding@resend.dev>';
  const subject = `[Portfolio] ${singleLine(message.subject)}`;
  const text = [
    `From: ${singleLine(message.name)} <${singleLine(message.email)}>`,
    `Subject: ${singleLine(message.subject)}`,
    '',
    message.message,
  ].join('\n');
  const html = `<p><strong>From:</strong> ${escapeHtml(message.name)} &lt;${escapeHtml(
    message.email,
  )}&gt;</p><p><strong>Subject:</strong> ${escapeHtml(message.subject)}</p><hr /><p style="white-space:pre-wrap">${escapeHtml(
    message.message,
  )}</p>`;

  try {
    const response = await postWithTimeout('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env('RESEND_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: singleLine(message.email),
        subject,
        text,
        html,
      }),
    });
    if (!response.ok)
      return { ok: false, reason: 'provider_error', provider: 'resend', status: response.status };
    const payload = (await response.json().catch(() => ({}))) as { id?: string };
    if (!payload.id)
      return { ok: false, reason: 'provider_error', provider: 'resend', status: response.status };
    return { ok: true, provider: 'resend', id: payload.id };
  } catch {
    return { ok: false, reason: 'provider_error', provider: 'resend' };
  }
}

async function sendWithEmailJs(message: ContactMessage, to: string): Promise<DeliveryResult> {
  const privateKey = env('EMAILJS_PRIVATE_KEY');
  try {
    const response = await postWithTimeout('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: env('EMAILJS_SERVICE_ID') || env('NEXT_PUBLIC_EMAILJS_SERVICE_ID'),
        template_id: env('EMAILJS_TEMPLATE_ID') || env('NEXT_PUBLIC_EMAILJS_TEMPLATE_ID'),
        user_id: env('EMAILJS_PUBLIC_KEY') || env('NEXT_PUBLIC_EMAILJS_PUBLIC_KEY'),
        ...(privateKey ? { accessToken: privateKey } : {}),
        template_params: {
          from_name: singleLine(message.name),
          from_email: singleLine(message.email),
          reply_to: singleLine(message.email),
          subject: singleLine(message.subject),
          message: message.message,
          to_email: to,
        },
      }),
    });
    // EmailJS answers 200 with the body "OK" on success.
    if (!response.ok)
      return { ok: false, reason: 'provider_error', provider: 'emailjs', status: response.status };
    return { ok: true, provider: 'emailjs' };
  } catch {
    return { ok: false, reason: 'provider_error', provider: 'emailjs' };
  }
}

export async function deliverContactMessage(
  message: ContactMessage,
  fallbackRecipient: string,
): Promise<DeliveryResult> {
  const to = env('CONTACT_TO_EMAIL') || fallbackRecipient;
  const provider = configuredProvider();
  if (provider === 'resend') return sendWithResend(message, to);
  if (provider === 'emailjs') return sendWithEmailJs(message, to);
  return { ok: false, reason: 'not_configured' };
}
