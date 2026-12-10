'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send, TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { contactFormSchema, type ContactFormValues } from '@/data/schema';
import { portfolio } from '@/data';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent'; to: string }
  | { kind: 'error'; message: string; mailto?: string };

type ServerResponse = {
  ok?: boolean;
  error?: string;
  mailto?: string;
  issues?: Partial<Record<keyof ContactFormValues, string[]>>;
};

const FIELDS = ['name', 'email', 'subject', 'message'] as const;

/**
 * Contact form. Success is shown only when `/api/contact` answers 200, which
 * it does only after the email provider confirms delivery. While a send is in
 * flight the button is disabled, so a double click cannot send twice.
 */
export function ContactForm() {
  const { email } = portfolio.profile;
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const startedAt = useRef<number>(0);
  const inFlight = useRef(false);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', honeypot: '' },
  });

  useEffect(() => {
    if (status.kind === 'sent' || status.kind === 'error') statusRef.current?.focus();
  }, [status]);

  async function onSubmit(values: ContactFormValues) {
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus({ kind: 'sending' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, startedAt: startedAt.current || undefined }),
      });
      const payload = (await response.json().catch(() => ({}))) as ServerResponse;

      if (response.ok && payload.ok) {
        setStatus({ kind: 'sent', to: email });
        toast.success('Message sent.');
        reset();
        startedAt.current = Date.now();
        return;
      }

      if (response.status === 422 && payload.issues) {
        for (const field of FIELDS) {
          const message = payload.issues[field]?.[0];
          if (message) setError(field, { type: 'server', message });
        }
      }

      setStatus({
        kind: 'error',
        message: payload.error ?? 'The message could not be sent. Try again, or email me directly.',
        mailto: payload.mailto,
      });
    } catch {
      setStatus({
        kind: 'error',
        message:
          'The message could not be sent because the connection failed. Check your connection and try again, or email me directly.',
      });
    } finally {
      inFlight.current = false;
    }
  }

  const sending = status.kind === 'sending';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={sending} className="space-y-6">
      {/* Honeypot: hidden from people and assistive technology, filled by bots. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="company-website">Leave this field empty</label>
        <input id="company-website" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            autoComplete="name"
            aria-required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
          {errors.name ? (
            <p id="name-error" className="text-[0.8125rem] text-rose">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          {errors.email ? (
            <p id="email-error" className="text-[0.8125rem] text-rose">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          aria-required
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          {...register('subject')}
        />
        {errors.subject ? (
          <p id="subject-error" className="text-[0.8125rem] text-rose">
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={7}
          aria-required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : 'message-hint'}
          {...register('message')}
        />
        {errors.message ? (
          <p id="message-error" className="text-[0.8125rem] text-rose">
            {errors.message.message}
          </p>
        ) : (
          <p id="message-hint" className="text-[0.8125rem] text-subtle">
            What you are building, and where I could help. At least 20 characters.
          </p>
        )}
      </div>

      {Object.keys(errors).length > 0 && status.kind !== 'error' ? (
        <p role="alert" className="text-[0.8125rem] text-rose">
          Fix the highlighted fields, then send again.
        </p>
      ) : null}

      <div ref={statusRef} tabIndex={-1} className="outline-none">
        {status.kind === 'sent' ? (
          <div role="status" className="flex gap-3 rounded-xl border border-teal/30 bg-teal/10 p-4">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden />
            <div>
              <p className="text-[0.9375rem] font-medium text-ink">Message sent</p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-muted">
                It was delivered to {status.to}. I&apos;ll reply to the email address you entered.
              </p>
            </div>
          </div>
        ) : null}
        {status.kind === 'error' ? (
          <div role="alert" className="flex gap-3 rounded-xl border border-rose/35 bg-rose/10 p-4">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-rose" aria-hidden />
            <div>
              <p className="text-[0.9375rem] font-medium text-ink">Message not sent</p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-muted">{status.message}</p>
              <a
                href={status.mailto ?? `mailto:${email}`}
                className="link-accent mt-2 inline-block text-[0.875rem]"
              >
                Email {email}
              </a>
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={sending}>
          {sending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Sending message
            </>
          ) : (
            <>
              Send message <Send aria-hidden />
            </>
          )}
        </Button>
        <p className="text-[0.8125rem] text-subtle">
          Or email{' '}
          <a href={`mailto:${email}`} className="link-accent">
            {email}
          </a>
        </p>
      </div>
    </form>
  );
}
