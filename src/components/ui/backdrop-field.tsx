'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * The parts of the backdrop that only the home page animates.
 *
 * - On every other page: the static dot grid.
 * - On the home page: the same dot grid drawn on a canvas, lit up around the
 *   visitor's pointer (a scanner spotlight). It redraws only when the pointer
 *   moves, so it costs nothing while the page is idle.
 */
export function BackdropGrid() {
  const pathname = usePathname();
  if (pathname !== '/') {
    return (
      <div className="dot-grid absolute inset-x-0 top-0 h-[46rem] [mask-image:linear-gradient(to_bottom,black_30%,transparent)]" />
    );
  }
  return <SpotlightGrid />;
}

const STEP = 24;
const RADIUS = 170;

function SpotlightGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let pointer = { x: -9999, y: -9999 };
    let frame = 0;

    const draw = () => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      for (let y = STEP / 2; y < height; y += STEP) {
        const fade = Math.max(0, 1 - y / (height * 0.95));
        for (let x = STEP / 2; x < width; x += STEP) {
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          const light = Math.max(0, 1 - distance / RADIUS);
          const alpha = 0.085 * fade + 0.55 * light * light;
          if (alpha < 0.01) continue;
          ctx.fillStyle = `rgba(191,224,255,${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 1 + light * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      schedule();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      const next = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      const wasNear = pointer.y < height + RADIUS;
      pointer = next;
      // Only redraw while the pointer is over (or just left) the grid.
      if (next.y < height + RADIUS || wasNear) schedule();
    };
    const onLeave = () => {
      pointer = { x: -9999, y: -9999 };
      schedule();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-x-0 top-0 h-[46rem] w-full" />;
}

export type RadarContact = { title: string; bearing: number; range: number };

/**
 * Radar sweep for the home page: the beam turns through the range rings and
 * each live project pings as a contact when the beam passes its bearing.
 * Bearings are degrees clockwise from north; range is in the rings' 1300-unit
 * viewBox. Contacts are placed in percentages of the rings' box, so they stay
 * on their rings at every screen size.
 */
export function RadarExtras({ contacts }: { contacts: RadarContact[] }) {
  const pathname = usePathname();
  if (pathname !== '/') return null;
  return (
    <>
      <div className="radar-sweep" />
      <ul className="hidden lg:block">
        {contacts.map((contact) => {
          const angle = (contact.bearing * Math.PI) / 180;
          const left = 50 + (Math.sin(angle) * contact.range * 100) / 1300;
          const top = 50 - (Math.cos(angle) * contact.range * 100) / 1300;
          const delay = `calc(${(contact.bearing / 360).toFixed(4)} * var(--radar-period) - var(--radar-period))`;
          return (
            <li
              key={contact.title}
              className="absolute size-0"
              style={{ left: `${left}%`, top: `${top}%`, ['--delay' as string]: delay }}
            >
              <span className="radar-contact-dot" />
              <span className="radar-contact-label">{contact.title}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
