import Link from 'next/link';
import { portfolio, resolveEvidence } from '@/data';
import { SkillLevelIndicator } from '@/components/ui/skill-level';

/** Every skill with its level and the work that backs it up. */
export function SkillsGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {portfolio.skillGroups.map((group) => (
        <section
          key={group.id}
          aria-labelledby={`skills-${group.id}`}
          className="card-surface reveal p-6 sm:p-8"
        >
          <h2 id={`skills-${group.id}`} className="text-xl font-semibold text-ink">
            {group.name}
          </h2>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{group.description}</p>

          <ul className="mt-6 divide-y divide-line border-t border-line">
            {group.skills.map((skill) => {
              const evidence = resolveEvidence(skill.evidence);
              const shown = evidence.slice(0, 3);
              const more = evidence.length - shown.length;
              return (
                <li key={skill.name} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <h3 className="text-[0.9375rem] font-medium text-ink">{skill.name}</h3>
                    <SkillLevelIndicator level={skill.level} />
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-subtle">
                    <span>Used in </span>
                    {shown.map((item, index) => (
                      <span key={item.label}>
                        {index > 0
                          ? index === shown.length - 1 && more === 0
                            ? ' and '
                            : ', '
                          : ''}
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="text-muted underline-offset-4 hover:text-brand-accent hover:underline"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <span className="text-muted">{item.label}</span>
                        )}
                      </span>
                    ))}
                    {more > 0 ? <span> and {more} more</span> : null}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
