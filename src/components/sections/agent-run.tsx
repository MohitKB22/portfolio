import type { CSSProperties } from 'react';
import Link from 'next/link';
import { portfolio } from '@/data';
import { cn } from '@/lib/utils';

/**
 * The hero's one loud element: an agent run that stops at an approval gate.
 *
 * It is an illustration of AutoMail Agent's pipeline (intent detection,
 * drafting, routing, approval), labelled as such in its footer, because demo
 * data gets labelled as demo data. The batch size and timings are made up for
 * the illustration; the categories and the gate rules are the real ones.
 *
 * On load the completed steps tick over one after another and the trace runs
 * down to the gate, which then keeps a slow amber pulse: the page's single
 * orchestrated motion. After that, light packets run down the finished steps
 * to the gate, and the panel reads as a hologram: corner brackets, a light
 * travelling round its border, scanlines and a slow scan band. It is CSS only (see the run-* rules in globals.css), so the
 * server-rendered HTML is complete and reduced-motion users get the end state.
 */

type Step = {
  title: string;
  detail?: string;
  time: string;
  state: 'done' | 'gate' | 'queued';
};

const STEPS: Step[] = [
  {
    title: 'Detect intent and sentiment for 14 emails',
    detail: 'Eight intent categories, a confidence score on each',
    time: '0.8 s',
    state: 'done',
  },
  {
    title: 'Draft a reply to each one',
    detail: 'Every draft stays editable',
    time: '6.4 s',
    state: 'done',
  },
  {
    title: 'Route to a team with a priority',
    detail: '3 marked urgent',
    time: '0.3 s',
    state: 'done',
  },
  { title: 'Hold 2 complaints for a person', time: 'paused', state: 'gate' },
  { title: 'Export the audit trail', time: 'queued', state: 'queued' },
];

export function AgentRun({ className }: { className?: string }) {
  const principle = portfolio.profile.principles[0];

  return (
    <div className={cn('relative', className)}>
      {/* HUD corner brackets, just outside the panel */}
      <span
        aria-hidden
        className="hud-bracket -top-2.5 -left-2.5 border-t-[1.5px] border-l-[1.5px]"
      />
      <span
        aria-hidden
        className="hud-bracket -top-2.5 -right-2.5 border-t-[1.5px] border-r-[1.5px]"
      />
      <span
        aria-hidden
        className="hud-bracket -bottom-2.5 -left-2.5 border-b-[1.5px] border-l-[1.5px]"
      />
      <span
        aria-hidden
        className="hud-bracket -right-2.5 -bottom-2.5 border-r-[1.5px] border-b-[1.5px]"
      />
      <figure
        aria-labelledby="agent-run-title"
        className={cn(
          'holo relative overflow-hidden rounded-[1.25rem] border border-line-strong bg-[linear-gradient(180deg,rgb(20_32_51/92%),rgb(13_20_32/96%))] shadow-[0_0_0_1px_rgb(191_224_255/4%)_inset,0_40px_90px_-40px_rgb(0_0_0/90%),0_0_80px_-34px_rgb(255_181_71/28%)]',
        )}
      >
        <span aria-hidden className="holo-scan" />
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p id="agent-run-title" className="text-[0.9375rem] font-semibold text-ink">
              Shared inbox triage
            </p>
            <p className="mt-0.5 font-mono text-xs text-subtle tabular-nums">
              run 7f3a, 41 s elapsed
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-amber/35 bg-amber/10 px-3 py-1 text-xs font-semibold whitespace-nowrap text-amber">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-amber shadow-[0_0_8px_var(--color-amber)]"
            />
            Waiting on you
          </span>
        </div>

        <ol className="relative px-5 pt-3 pb-2 sm:px-6">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              data-state={step.state}
              className="run-step relative grid grid-cols-[2rem_minmax(0,1fr)] gap-3.5 py-3 sm:grid-cols-[2rem_minmax(0,1fr)_auto]"
              style={{ '--i': index } as CSSProperties}
            >
              <span
                aria-hidden
                className={cn(
                  'run-mark relative z-10 grid size-8 place-items-center rounded-full border-[1.5px] font-mono text-xs',
                  step.state === 'done' && 'run-mark-done border-ice bg-ice text-night',
                  step.state === 'gate' &&
                    'run-mark-gate border-amber bg-elevated text-amber shadow-[0_0_0_5px_rgb(255_181_71/12%),0_0_20px_rgb(255_181_71/40%)]',
                  step.state === 'queued' && 'border-line-strong bg-elevated text-subtle',
                )}
              >
                {index + 1}
              </span>
              {step.state === 'done' ? <span aria-hidden className="run-packet" /> : null}
              <div className="min-w-0 pt-1">
                <p
                  className={cn(
                    'text-[0.9375rem] leading-snug font-medium',
                    step.state === 'queued' ? 'text-subtle' : 'text-ink',
                  )}
                >
                  {step.title}
                  <span className="sr-only">
                    {step.state === 'done'
                      ? ' (done)'
                      : step.state === 'gate'
                        ? ' (waiting for approval)'
                        : ' (queued)'}
                  </span>
                </p>
                {step.detail ? (
                  <p className="mt-0.5 text-[0.8125rem] text-muted">{step.detail}</p>
                ) : null}
                {step.state === 'gate' ? (
                  <div className="run-gate mt-3 rounded-xl border border-amber/30 bg-amber/[0.06] p-4">
                    <p className="text-[0.8125rem] leading-relaxed text-[#f3ddb8]">
                      Complaints and urgent messages always need a person to approve them. The other
                      12 drafts are ready for your review.
                    </p>
                    <div aria-hidden className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-lg bg-amber px-3 py-1.5 text-[0.8125rem] font-semibold whitespace-nowrap text-[#1a1203]">
                        Review 12 drafts
                      </span>
                      <span className="rounded-lg border border-amber/40 px-3 py-1.5 text-[0.8125rem] font-semibold whitespace-nowrap text-amber">
                        Open 2 held
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>
              <span
                aria-hidden
                className="hidden pt-1.5 font-mono text-xs text-subtle tabular-nums sm:block"
              >
                {step.time}
              </span>
            </li>
          ))}
        </ol>

        <figcaption className="flex flex-col gap-1 border-t border-line px-5 py-4 text-xs leading-relaxed text-subtle sm:px-6">
          <span className="text-muted">{principle}</span>
          <span>
            Illustrative run of{' '}
            <Link href="/projects/automail-agent" className="link-accent">
              AutoMail Agent
            </Link>
            &rsquo;s pipeline, with made-up timings.
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
