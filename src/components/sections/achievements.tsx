import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { portfolio } from '@/data';

export function Achievements() {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {portfolio.achievements.map((achievement) => {
        const external = achievement.href?.startsWith('http') ?? false;
        return (
          <li key={achievement.title} className="card-surface reveal flex flex-col p-6 sm:p-7">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[1.75rem] leading-none font-semibold tracking-tight text-ink">
                {achievement.metric}
              </p>
              <p className="text-[0.8125rem] text-subtle">{achievement.date}</p>
            </div>
            <h3 className="mt-5 text-[1.0625rem] font-semibold text-ink">{achievement.title}</h3>
            <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">
              {achievement.description}
            </p>
            {achievement.href && achievement.linkLabel ? (
              external ? (
                <a
                  href={achievement.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-brand-accent hover:underline hover:underline-offset-4"
                >
                  {achievement.linkLabel} <ArrowUpRight className="size-4" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Link
                  href={achievement.href}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-brand-accent hover:underline hover:underline-offset-4"
                >
                  {achievement.linkLabel} <ArrowRight className="size-4" aria-hidden />
                </Link>
              )
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
