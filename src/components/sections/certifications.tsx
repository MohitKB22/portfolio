import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '@/data';

/** Grouped by issuer, so a run of related course badges reads as one block. */
export function Certifications() {
  const groups = new Map<string, typeof portfolio.certifications>();
  for (const certification of portfolio.certifications) {
    const key = certification.platform;
    groups.set(key, [...(groups.get(key) ?? []), certification]);
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[...groups.entries()].map(([platform, items]) => (
        <section key={platform} aria-label={platform} className="card-surface reveal p-6 sm:p-7">
          <h3 className="text-[0.9375rem] font-semibold text-ink">{platform}</h3>
          <ul className="mt-4 divide-y divide-line">
            {items.map((certification) => (
              <li key={certification.name} className="py-3 first:pt-0 last:pb-0">
                {certification.url ? (
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 text-[0.9375rem] leading-snug text-ink hover:text-brand-accent"
                  >
                    {certification.name}
                    <ArrowUpRight
                      aria-hidden
                      className="mt-0.5 size-3.5 shrink-0 text-subtle group-hover:text-brand-accent"
                    />
                    <span className="sr-only">(course page, opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="text-[0.9375rem] leading-snug text-ink">
                    {certification.name}
                  </span>
                )}
                <p className="mt-1 text-[0.8125rem] text-subtle">
                  {certification.issuer}
                  {certification.year ? `, ${certification.year}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
