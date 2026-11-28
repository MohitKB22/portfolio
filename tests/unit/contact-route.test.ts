// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/contact/route';
import { resetContactGuards } from '@/lib/contact-guard';

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  subject: 'AI Engineer role',
  message: 'We are hiring an AI engineer for our applied AI team and would like to talk.',
};

let ipCounter = 0;

function request(body: unknown, headers: Record<string, string> = {}) {
  ipCounter += 1;
  return new Request('https://portfolio.test/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      host: 'portfolio.test',
      'x-forwarded-for': `203.0.113.${ipCounter}`,
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

const ENV_KEYS = [
  'RESEND_API_KEY',
  'CONTACT_TO_EMAIL',
  'CONTACT_FROM_EMAIL',
  'EMAILJS_SERVICE_ID',
  'EMAILJS_TEMPLATE_ID',
  'EMAILJS_PUBLIC_KEY',
  'EMAILJS_PRIVATE_KEY',
  'NEXT_PUBLIC_EMAILJS_SERVICE_ID',
  'NEXT_PUBLIC_EMAILJS_TEMPLATE_ID',
  'NEXT_PUBLIC_EMAILJS_PUBLIC_KEY',
];

beforeEach(() => {
  resetContactGuards();
  for (const key of ENV_KEYS) delete process.env[key];
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('POST /api/contact', () => {
  it('never reports success when no email service is configured', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);

    const response = await POST(request(valid));
    const payload = await response.json();

    expect(response.status).toBe(503);
    expect(payload.ok).toBeUndefined();
    expect(payload.mailto).toMatch(/^mailto:mohitbarse2230@gmail\.com/);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('reports success only after Resend returns a message id', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    process.env.CONTACT_TO_EMAIL = 'inbox@example.com';
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ id: 'email_123' }), { status: 200 }));
    vi.stubGlobal('fetch', fetchSpy);

    const response = await POST(request(valid));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetchSpy).toHaveBeenCalledOnce();
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe('https://api.resend.com/emails');
    const sent = JSON.parse(init.body as string);
    expect(sent.to).toEqual(['inbox@example.com']);
    expect(sent.reply_to).toBe('ada@example.com');
    expect(sent.subject).toBe('[Portfolio] AI Engineer role');
    expect(init.headers.Authorization).toBe('Bearer re_test_key');
  });

  it('returns 502 when the provider rejects the message', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 403 })));

    const response = await POST(request(valid));
    expect(response.status).toBe(502);
    expect((await response.json()).ok).toBeUndefined();
  });

  it('returns 502 when the provider cannot be reached', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('network down')));

    const response = await POST(request(valid));
    expect(response.status).toBe(502);
  });

  it('delivers through EmailJS when only EmailJS is configured', async () => {
    process.env.EMAILJS_SERVICE_ID = 'service_x';
    process.env.EMAILJS_TEMPLATE_ID = 'template_x';
    process.env.EMAILJS_PUBLIC_KEY = 'public_x';
    process.env.EMAILJS_PRIVATE_KEY = 'private_x';
    const fetchSpy = vi.fn().mockResolvedValue(new Response('OK', { status: 200 }));
    vi.stubGlobal('fetch', fetchSpy);

    const response = await POST(request(valid));

    expect(response.status).toBe(200);
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe('https://api.emailjs.com/api/v1.0/email/send');
    const sent = JSON.parse(init.body as string);
    expect(sent).toMatchObject({
      service_id: 'service_x',
      template_id: 'template_x',
      user_id: 'public_x',
      accessToken: 'private_x',
    });
    expect(sent.template_params.from_email).toBe('ada@example.com');
  });

  it('returns field errors for invalid input without calling the provider', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);

    const response = await POST(request({ ...valid, email: 'not-an-email', message: 'short' }));
    const payload = await response.json();

    expect(response.status).toBe(422);
    expect(payload.issues.email).toBeDefined();
    expect(payload.issues.message).toBeDefined();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('accepts and silently drops a filled honeypot', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);

    const response = await POST(request({ ...valid, honeypot: 'https://spam.example' }));
    expect(response.status).toBe(200);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('rejects a submission made faster than a person can type', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);

    const response = await POST(request({ ...valid, startedAt: Date.now() - 500 }));
    expect(response.status).toBe(400);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('does not deliver the same message twice', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    const fetchSpy = vi
      .fn()
      .mockImplementation(
        async () => new Response(JSON.stringify({ id: 'email_1' }), { status: 200 }),
      );
    vi.stubGlobal('fetch', fetchSpy);

    expect((await POST(request(valid))).status).toBe(200);
    expect((await POST(request(valid))).status).toBe(409);
    expect(fetchSpy).toHaveBeenCalledOnce();
  });

  it('rate-limits a single connection', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockImplementation(async () => new Response(JSON.stringify({ id: 'e' }), { status: 200 })),
    );
    const sameIp = { 'x-forwarded-for': '198.51.100.7' };
    for (let i = 0; i < 5; i += 1) {
      const response = await POST(request({ ...valid, subject: `Role enquiry ${i}` }, sameIp));
      expect(response.status).toBe(200);
    }
    const limited = await POST(request({ ...valid, subject: 'Role enquiry 6' }, sameIp));
    expect(limited.status).toBe(429);
  });

  it('rejects requests from another origin', async () => {
    const response = await POST(request(valid, { origin: 'https://evil.example' }));
    expect(response.status).toBe(403);
  });

  it('rejects malformed JSON', async () => {
    const response = await POST(request('{not json'));
    expect(response.status).toBe(400);
  });

  it('escapes HTML in the delivered email', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    const fetchSpy = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ id: 'email_2' }), { status: 200 }));
    vi.stubGlobal('fetch', fetchSpy);

    await POST(
      request({ ...valid, message: '<script>alert(1)</script> please reply soon thanks' }),
    );
    const sent = JSON.parse(fetchSpy.mock.calls[0]![1].body as string);
    expect(sent.html).not.toContain('<script>');
    expect(sent.html).toContain('&lt;script&gt;');
  });
});
