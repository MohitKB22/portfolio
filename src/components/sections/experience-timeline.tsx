import { portfolio } from '@/data';
import { Badge } from '@/components/ui/badge';
import { cn, durationBetween, formatDateRange } from '@/lib/utils';

/**
 * Roles in order, newest first. `compact` drops the highlights and stack, for
 * the homepage; the full version is used on About and Experience.
 */
export function ExperienceTimeline({ compact = false }: { compact?: boolean }) {
  return (
    <ol className="relative">
      <span aria-hidden className="absolute top-3 bottom-3 left-[5px] w-px bg-line" />

      {portfolio.experience.map((role) => (
        <li key={role.id} className="reveal relative pb-10 pl-8 last:pb-0">
          <span
            aria-hidden
            className={cn(
              'absolute top-[0.45rem] left-0 size-[11px] rounded-full border-2 border-night',
              role.current ? 'bg-teal' : 'bg-line-strong',
            )}
          />

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-[1.0625rem] font-semibold text-ink">{role.role}</h3>
            {role.current ? <Badge variant="success">Current</Badge> : null}
          </div>
          <p className="mt-1 text-[0.9375rem] text-muted">
            {role.companyUrl ? (
              <a
                href={role.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink hover:text-brand-accent"
              >
                {role.company}
              </a>
            ) : (
              <span className="text-ink">{role.company}</span>
            )}
            <span className="text-subtle">, {role.location}</span>
          </p>
          <p className="mt-1 text-[0.8125rem] text-subtle">
            {formatDateRange(role.start, role.end)}
            <span className="sr-only">, </span>
            <span aria-hidden> · </span>
            {durationBetween(role.start, role.end)}
          </p>

          <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">
            {role.summary}
          </p>

          {compact ? null : (
            <>
              <ul className="mt-4 max-w-[68ch] space-y-2.5">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-brand"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${role.company} technology`}>
                {role.stack.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
