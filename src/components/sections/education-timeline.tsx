import { portfolio } from '@/data';

export function EducationTimeline() {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {portfolio.education.map((entry) => (
        <li
          key={entry.id}
          className="reveal grid gap-2 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8"
        >
          <p className="text-[0.9375rem] text-subtle tabular-nums">
            {entry.start} to {entry.end}
          </p>
          <div>
            <h3 className="text-[1.0625rem] font-semibold text-ink">{entry.institution}</h3>
            <p className="mt-1 text-[0.9375rem] text-muted">
              {entry.degree}, {entry.field}
            </p>
            <p className="mt-1 text-[0.8125rem] text-subtle">
              {entry.location}
              {entry.score ? (
                <>
                  <span aria-hidden> · </span>
                  <span className="sr-only">, </span>
                  {entry.scoreLabel}: <span className="text-muted">{entry.score}</span>
                </>
              ) : null}
            </p>
            {entry.highlights.length > 0 ? (
              <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">
                {entry.highlights.join(' ')}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
