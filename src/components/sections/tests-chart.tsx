'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type TestRow = { slug: string; title: string; frontend: number; other: number };

/**
 * Automated tests per project, from each project's own verified metrics.
 *
 * The server renders the finished chart. On the client, if motion is allowed
 * and the chart has not been seen yet, the bars empty and then charge up when
 * it scrolls into view, each with a bright tip, while the numbers count up to
 * their real totals. It plays once.
 */
export function TestsChart({ rows, className }: { rows: TestRow[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);
  const [charging, setCharging] = useState(false);
  const max = Math.max(...rows.map((row) => row.frontend + row.other), 1);
  const total = rows.reduce((sum, row) => sum + row.frontend + row.other, 0);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) return; // already on screen
    setProgress(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setCharging(true);
        const start = performance.now();
        const duration = 1400;
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(step);
          else setCharging(false);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={cn('card-surface p-6 sm:p-8', className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h3 className="text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">
          Automated tests per project
        </h3>
        <p className="text-sm text-muted">
          <span className="font-semibold text-ice tabular-nums">
            {total.toLocaleString('en-IN')}
          </span>{' '}
          tests across {rows.length} projects
        </p>
      </div>

      <ul className="mt-7 flex flex-col gap-4">
        {rows.map((row) => {
          const sum = row.frontend + row.other;
          const shown = Math.round(sum * progress);
          const otherWidth = (row.other / max) * 100 * progress;
          const frontendWidth = (row.frontend / max) * 100 * progress;
          return (
            <li
              key={row.slug}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[12rem_minmax(0,1fr)_3.5rem]"
            >
              <Link
                href={`/projects/${row.slug}`}
                className="truncate text-sm text-muted hover:text-ink sm:order-none"
              >
                {row.title}
              </Link>
              <span className="text-right font-mono text-sm text-ice tabular-nums sm:order-last">
                {shown}
                <span className="sr-only">
                  {' '}
                  tests
                  {row.frontend
                    ? ` (${row.other} backend and other, ${row.frontend} frontend)`
                    : ''}
                </span>
              </span>
              <span
                aria-hidden
                className="relative col-span-2 flex h-3.5 overflow-visible rounded-[3px] bg-line/60 sm:col-span-1"
              >
                <span
                  className="h-full rounded-l-[3px] bg-ice"
                  style={{ width: `${otherWidth}%` }}
                />
                <span
                  className="h-full rounded-r-[3px] bg-ice/45"
                  style={{ width: `${frontendWidth}%` }}
                />
                {charging ? (
                  <span
                    className="absolute -top-1 h-5.5 w-1.5 rounded-full bg-white shadow-[0_0_14px_3px_rgb(191_224_255/70%)]"
                    style={{ left: `calc(${otherWidth + frontendWidth}% - 3px)` }}
                  />
                ) : null}
              </span>
            </li>
          );
        })}
      </ul>

      <p aria-hidden className="mt-6 flex gap-5 text-xs text-subtle">
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-[2px] bg-ice" /> Backend and other
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-[2px] bg-ice/45" /> Frontend
        </span>
      </p>
    </div>
  );
}
