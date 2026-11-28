import { cn } from '@/lib/utils';
import { portfolio } from '@/data';

export function AvailabilityPill({ className }: { className?: string }) {
  const { availability } = portfolio.profile;
  const isOpen = availability.status !== 'unavailable';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.8125rem] font-medium',
        isOpen
          ? 'border-teal/30 bg-teal/10 text-teal'
          : 'border-line bg-[var(--panel-2)] text-muted',
        className,
      )}
    >
      <span aria-hidden className={cn('size-1.5 rounded-full', isOpen ? 'bg-teal' : 'bg-subtle')} />
      {availability.label}
    </span>
  );
}
