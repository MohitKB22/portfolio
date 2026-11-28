import { cn } from '@/lib/utils';

/**
 * Page background. Static by design: one violet wash behind the hero, a faint
 * cyan counterweight, and a grid that fades out below the fold. Nothing here
 * animates or blurs, so it costs nothing after first paint.
 */
export function Backdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn('pointer-events-none fixed inset-0 -z-10 overflow-hidden', className)}
    >
      <div className="absolute inset-0 bg-night" />
      <div className="absolute inset-0 bg-[radial-gradient(52rem_34rem_at_8%_-12%,var(--violet-wash),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(40rem_28rem_at_96%_-6%,var(--cyan-wash),transparent_70%)]" />
      <div className="line-grid absolute inset-x-0 top-0 h-[44rem] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
    </div>
  );
}
