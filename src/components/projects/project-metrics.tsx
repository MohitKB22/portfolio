import type { ProjectMetric } from '@/data';
import { cn } from '@/lib/utils';

/** Verified figures only. The note, when present, says where a number comes from. */
export function ProjectMetrics({
  metrics,
  size = 'md',
  showNotes = true,
  className,
}: {
  metrics: ProjectMetric[];
  size?: 'md' | 'lg';
  /** Compact cards hide the source notes; case studies show them. */
  showNotes?: boolean;
  className?: string;
}) {
  if (metrics.length === 0) return null;
  return (
    <dl className={cn('grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3', className)}>
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col">
          <dt className="order-2 mt-1 text-[0.8125rem] leading-snug text-muted">{metric.label}</dt>
          <dd
            className={cn(
              'order-1 font-mono font-medium text-ink tabular-nums',
              size === 'lg' ? 'text-2xl sm:text-[1.75rem]' : 'text-xl',
            )}
          >
            {metric.value}
          </dd>
          {showNotes && metric.note ? (
            <dd className="order-3 mt-0.5 text-xs leading-snug text-subtle">{metric.note}</dd>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
