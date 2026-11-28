import { createHash } from 'node:crypto';

/**
 * In-memory abuse guards for the contact endpoint: a per-IP rate limit and a
 * short-lived record of sent messages so a double submit is not delivered
 * twice. On serverless hosting the state lives per warm instance, which is
 * enough to absorb bursts; it is not a durable quota.
 */

export const MIN_FILL_MS = 3_000;
export const RATE_WINDOW_MS = 10 * 60_000;
export const RATE_MAX = 5;
export const DUPLICATE_WINDOW_MS = 10 * 60_000;

const sentByIp = new Map<string, number[]>();
const sentMessages = new Map<string, number>();

function prune(now: number) {
  for (const [ip, stamps] of sentByIp) {
    const kept = stamps.filter((t) => now - t < RATE_WINDOW_MS);
    if (kept.length === 0) sentByIp.delete(ip);
    else sentByIp.set(ip, kept);
  }
  for (const [hash, stamp] of sentMessages) {
    if (now - stamp >= DUPLICATE_WINDOW_MS) sentMessages.delete(hash);
  }
}

export function messageFingerprint(email: string, subject: string, message: string): string {
  return createHash('sha256')
    .update([email.trim().toLowerCase(), subject.trim(), message.trim()].join('\u0000'))
    .digest('hex');
}

export function isRateLimited(ip: string, now = Date.now()): boolean {
  prune(now);
  return (sentByIp.get(ip)?.length ?? 0) >= RATE_MAX;
}

export function isDuplicate(fingerprint: string, now = Date.now()): boolean {
  prune(now);
  return sentMessages.has(fingerprint);
}

/** Call only after the provider confirmed delivery. */
export function recordSent(ip: string, fingerprint: string, now = Date.now()) {
  sentByIp.set(ip, [...(sentByIp.get(ip) ?? []), now]);
  sentMessages.set(fingerprint, now);
}

export function resetContactGuards() {
  sentByIp.clear();
  sentMessages.clear();
}
