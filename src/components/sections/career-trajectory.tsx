'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type Stop = { date: string; title: string; detail: string; current: boolean };

/*
 * One rising path through the career so far. The curve is a fixed cubic in a
 * 1000×300 box; stops sit at fixed points along it, and the box keeps that
 * aspect ratio so percentage positions stay on the line at any width.
 */
const P0 = [20, 285];
const P1 = [420, 285];
const P2 = [600, 30];
const P3 = [985, 22];
const PATH = `M${P0} C${P1} ${P2} ${P3}`;
const STOP_T = [0.02, 0.42, 0.62, 0.95];

function pointAt(t: number) {
  const u = 1 - t;
  const x = u ** 3 * P0[0]! + 3 * u * u * t * P1[0]! + 3 * u * t * t * P2[0]! + t ** 3 * P3[0]!;
  const y = u ** 3 * P0[1]! + 3 * u * u * t * P1[1]! + 3 * u * t * t * P2[1]! + t ** 3 * P3[1]!;
  return { x, y };
}

/** Where each stop's label sits relative to its point, so none collide. */
const PLACEMENT: { side: 'above' | 'below'; align: 'start' | 'end' }[] = [
  { side: 'above', align: 'start' },
  { side: 'below', align: 'start' },
  { side: 'above', align: 'end' },
  { side: 'below', align: 'end' },
];

/**
 * As the visitor scrolls the section into view, the line draws forward from
 * the first stop and each stop lights up as the line reaches it, ending on
 * the current role in teal. The server renders it fully drawn; reduced motion
 * keeps it that way.
 */
export function CareerTrajectory({ stops, className }: { stops: Stop[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);
  const shown = stops.slice(0, STOP_T.length);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const view = window.innerHeight;
      const raw = (view * 0.9 - rect.top) / (rect.height + view * 0.25);
      setProgress(Math.max(0, Math.min(1, raw)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {/* Wide screens: the curve */}
      <div className="relative hidden aspect-[1000/300] lg:block">
        <svg
          viewBox="0 0 1000 300"
          className="absolute inset-0 size-full overflow-visible"
          fill="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="trajectory-gradient" x1="0" x2="1">
              <stop offset="0" stopColor="#2B3D5A" />
              <stop offset="0.6" stopColor="#BFE0FF" />
              <stop offset="1" stopColor="#6EE7B7" />
            </linearGradient>
          </defs>
          <path d={PATH} stroke="#1F2D44" strokeWidth="2" strokeDasharray="4 7" />
          <path
            d={PATH}
            pathLength={1}
            stroke="url(#trajectory-gradient)"
            strokeWidth="2.5"
            strokeDasharray="1"
            strokeDashoffset={1 - progress}
          />
          <path
            d={PATH}
            pathLength={1}
            stroke="url(#trajectory-gradient)"
            strokeOpacity="0.12"
            strokeWidth="12"
            strokeDasharray="1"
            strokeDashoffset={1 - progress}
          />
        </svg>
        <ol>
          {shown.map((stop, index) => {
            const t = STOP_T[index]!;
            const { x, y } = pointAt(t);
            const lit = progress >= t - 0.005;
            const place = PLACEMENT[index]!;
            return (
              <li
                key={`${stop.date}-${stop.title}`}
                className="absolute"
                style={{ left: `${x / 10}%`, top: `${(y / 300) * 100}%` }}
              >
                <span
                  aria-hidden
                  className={cn(
                    'absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300',
                    stop.current ? 'size-3.5' : 'size-2.5',
                    lit
                      ? stop.current
                        ? 'bg-teal shadow-[0_0_0_6px_rgb(110_231_183/16%),0_0_18px_rgb(110_231_183/60%)]'
                        : 'bg-ink shadow-[0_0_12px_rgb(191_224_255/50%)]'
                      : 'border-[1.5px] border-subtle bg-night',
                  )}
                />
                <div
                  className={cn(
                    'absolute w-64 transition-opacity duration-300',
                    place.side === 'above' ? 'bottom-4' : 'top-4',
                    place.align === 'start' ? '-left-2' : '-right-2 text-right',
                    lit ? 'opacity-100' : 'opacity-35',
                  )}
                >
                  <p
                    className={cn(
                      'text-base font-semibold',
                      stop.current ? 'text-teal' : 'text-ink',
                    )}
                  >
                    {stop.date}
                    {stop.current ? <span className="ml-2 text-xs font-medium">now</span> : null}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{stop.title}</p>
                  <p className="text-[0.8125rem] text-subtle">{stop.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Small screens: the same path, drawn down the side */}
      <ol className="relative flex flex-col gap-7 pl-7 lg:hidden">
        <span aria-hidden className="absolute top-1.5 bottom-1.5 left-[5px] w-px bg-line-strong" />
        <span
          aria-hidden
          className="absolute top-1.5 left-[5px] w-px origin-top bg-gradient-to-b from-line-strong via-ice to-teal"
          style={{ height: `calc((100% - 0.75rem) * ${progress})` }}
        />
        {shown.map((stop, index) => {
          const lit = progress >= index / Math.max(1, shown.length - 1) - 0.02;
          return (
            <li key={`${stop.date}-${stop.title}-m`} className="relative">
              <span
                aria-hidden
                className={cn(
                  'absolute top-1.5 -left-7 size-[11px] rounded-full transition-colors duration-300',
                  lit
                    ? stop.current
                      ? 'bg-teal'
                      : 'bg-ink'
                    : 'border-[1.5px] border-subtle bg-night',
                )}
              />
              <p className={cn('text-base font-semibold', stop.current ? 'text-teal' : 'text-ink')}>
                {stop.date}
                {stop.current ? <span className="ml-2 text-xs font-medium">now</span> : null}
              </p>
              <p className="mt-0.5 text-sm text-muted">{stop.title}</p>
              <p className="text-[0.8125rem] text-subtle">{stop.detail}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
