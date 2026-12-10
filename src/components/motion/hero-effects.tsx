'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const GLYPHS = '01<>/{}[]#*+=ABCDEFGHKMNPRSTVXZ';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Decodes its text on load: each letter cycles through code glyphs and settles
 * left to right in under a second. The server renders the final text, and the
 * letters are spans whose text is swapped in place, so the heading's text is
 * always the real name once the effect ends (and right away without JS or
 * with reduced motion). On a first visit it waits for the boot screen.
 */
export function DecodeText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>('[data-char]'));
    const total = 26;
    let frame = 0;
    let timer = 0;
    const tick = () => {
      frame += 1;
      letters.forEach((span, index) => {
        const char = span.dataset.char ?? '';
        if (char === ' ') return;
        const settleAt = Math.floor((index / letters.length) * total * 0.75) + 6;
        const settled = frame >= settleAt;
        span.textContent = settled ? char : GLYPHS[(index * 7 + frame * 3) % GLYPHS.length]!;
        span.classList.toggle('text-ice/70', !settled);
      });
      if (frame < total) timer = window.setTimeout(tick, 34);
    };
    // On a first visit the boot screen is still showing; start once it clears.
    const booting = !document.documentElement.classList.contains('booted');
    timer = window.setTimeout(tick, booting ? 1150 : 0);
    return () => window.clearTimeout(timer);
  }, [text]);

  return (
    <span ref={ref} className={className}>
      {Array.from(text).map((char, index) => (
        <span key={`${char}-${index}`} data-char={char}>
          {char}
        </span>
      ))}
    </span>
  );
}

/**
 * Tilts its child a few degrees toward the pointer, like a panel floating in
 * front of you. Desktop pointers only; off with reduced motion.
 */
export function TiltPanel({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    let target = { x: 0, y: 0 };
    const apply = () => {
      frame = 0;
      element.style.transform = `rotateY(${target.x.toFixed(2)}deg) rotateX(${target.y.toFixed(2)}deg)`;
    };
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const dx = (event.clientX - (rect.left + rect.width / 2)) / 720;
      const dy = (event.clientY - (rect.top + rect.height / 2)) / 720;
      target = { x: Math.max(-7, Math.min(7, dx * 7)), y: Math.max(-5, Math.min(5, -dy * 5)) };
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={cn('[perspective:1400px]', className)}>
      <div
        ref={ref}
        className="transition-transform duration-300 ease-out [transform-style:preserve-3d]"
      >
        {children}
      </div>
    </div>
  );
}

type Lock = { left: number; top: number; width: number; height: number } | null;

/**
 * Inside the hero, the pointer becomes a crosshair reticle with live
 * coordinates; over a link or button it locks on, drawing HUD brackets round
 * it. The native cursor comes back everywhere else, on touch screens and with
 * reduced motion. The reticle is decorative and never takes events.
 */
export function TargetingCursor({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const areaRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [inside, setInside] = useState(false);
  const [lock, setLock] = useState<Lock>(null);

  useEffect(() => {
    setEnabled(!prefersReducedMotion() && window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    const area = areaRef.current;
    if (!enabled || !area) return;
    let frame = 0;
    let point = { x: 0, y: 0 };
    const paint = () => {
      frame = 0;
      const reticle = reticleRef.current;
      if (reticle) reticle.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
      if (coordsRef.current) {
        coordsRef.current.textContent = `x ${String(Math.round(point.x)).padStart(4, '0')}  y ${String(Math.round(point.y)).padStart(4, '0')}`;
      }
    };
    const onMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      const target = (event.target as HTMLElement | null)?.closest('a, button');
      if (target && area.contains(target)) {
        const box = target.getBoundingClientRect();
        setLock({
          left: box.left - rect.left,
          top: box.top - rect.top,
          width: box.width,
          height: box.height,
        });
      } else {
        setLock(null);
      }
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onEnter = () => setInside(true);
    const onLeave = () => {
      setInside(false);
      setLock(null);
    };
    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerenter', onEnter);
    area.addEventListener('pointerleave', onLeave);
    return () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerenter', onEnter);
      area.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return (
    <div
      ref={areaRef}
      className={cn('relative', enabled && 'cursor-none [&_*]:cursor-none', className)}
    >
      {children}
      {enabled ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
          {lock ? (
            <div
              className="absolute transition-all duration-150 ease-out"
              style={{
                left: lock.left - 6,
                top: lock.top - 6,
                width: lock.width + 12,
                height: lock.height + 12,
              }}
            >
              <span className="hud-bracket top-0 left-0 border-t-[1.5px] border-l-[1.5px]" />
              <span className="hud-bracket top-0 right-0 border-t-[1.5px] border-r-[1.5px]" />
              <span className="hud-bracket bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]" />
              <span className="hud-bracket right-0 bottom-0 border-r-[1.5px] border-b-[1.5px]" />
            </div>
          ) : null}
          <div
            ref={reticleRef}
            className={cn(
              'absolute top-0 left-0 transition-opacity duration-150',
              inside ? 'opacity-100' : 'opacity-0',
            )}
          >
            <svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              className={cn(
                '-translate-x-1/2 -translate-y-1/2 transition-transform duration-150',
                lock && 'scale-75',
              )}
            >
              <circle cx="22" cy="22" r="10" stroke="#BFE0FF" strokeWidth="1.5" />
              <path d="M22 2v10M22 32v10M2 22h10M32 22h10" stroke="#BFE0FF" strokeWidth="1.5" />
              <circle cx="22" cy="22" r="1.75" fill="#BFE0FF" />
            </svg>
            <span
              ref={coordsRef}
              className={cn(
                'absolute top-3 left-5 font-mono text-[0.6875rem] whitespace-pre text-subtle',
                lock && 'hidden',
              )}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
