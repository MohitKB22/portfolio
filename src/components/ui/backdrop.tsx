import { cn } from '@/lib/utils';

/**
 * Page background: a plotting surface. A dot grid that fades out below the
 * fold and a set of range rings in the top-right corner, like the scope on an
 * instrument panel. Static by design: nothing here animates or blurs, so it
 * costs nothing after first paint.
 */
export function Backdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn('pointer-events-none fixed inset-0 -z-10 overflow-hidden', className)}
    >
      <div className="absolute inset-0 bg-night" />
      <div className="absolute inset-0 bg-[radial-gradient(48rem_30rem_at_78%_-8%,var(--ice-wash),transparent_70%)]" />
      <div className="dot-grid absolute inset-x-0 top-0 h-[46rem] [mask-image:linear-gradient(to_bottom,black_30%,transparent)]" />
      <svg
        viewBox="0 0 1300 1300"
        fill="none"
        className="absolute -top-[22rem] -right-[30rem] size-[72rem] sm:-top-[18rem] sm:-right-[22rem]"
      >
        <g stroke="var(--ring)">
          <circle cx="650" cy="650" r="180" />
          <circle cx="650" cy="650" r="300" />
          <circle cx="650" cy="650" r="420" />
          <circle cx="650" cy="650" r="540" />
          <circle cx="650" cy="650" r="640" />
          <path d="M650 0v1300M0 650h1300" />
        </g>
        <path d="M650 230a420 420 0 0 1 297 123" stroke="rgb(191 224 255 / 16%)" strokeWidth="2" />
        <circle cx="947" cy="353" r="4" fill="rgb(191 224 255 / 45%)" />
      </svg>
    </div>
  );
}
