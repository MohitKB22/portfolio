import type { SkillLevel } from '@/data';
import { portfolio } from '@/data';
import { cn } from '@/lib/utils';

const FILLED: Record<SkillLevel, number> = { working: 1, proficient: 2, core: 3 };

/**
 * A three-step indicator with the level's name beside it. The steps are a
 * visual shorthand; the label carries the meaning, so nothing depends on
 * reading the segments.
 */
export function SkillLevelIndicator({
  level,
  className,
}: {
  level: SkillLevel;
  className?: string;
}) {
  const filled = FILLED[level];
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span aria-hidden className="flex gap-1">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={cn(
              'h-1.5 w-4 rounded-full',
              step <= filled ? 'bg-brand' : 'bg-[var(--panel-3)]',
            )}
          />
        ))}
      </span>
      <span className="text-[0.8125rem] text-muted">{portfolio.skillLevels[level].label}</span>
    </span>
  );
}
