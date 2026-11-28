import { getGitHubStats } from '@/lib/github';
import { Badge } from '@/components/ui/badge';

/**
 * Live GitHub numbers, revalidated hourly on the server. Renders nothing if the
 * API is unreachable or rate-limited — the page never depends on it.
 */
export async function GitHubStats() {
  const stats = await getGitHubStats();
  if (!stats) return null;

  const tiles = [
    { label: 'Public repositories', value: stats.publicRepos },
    { label: 'Stars across repositories', value: stats.totalStars },
    { label: 'Followers', value: stats.followers },
  ];

  return (
    <section aria-labelledby="github-stats-heading" className="card-surface reveal p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="github-stats-heading" className="text-[1.0625rem] font-semibold text-ink">
          Live from GitHub
        </h2>
        <p className="text-[0.8125rem] text-subtle">
          Fetched from the GitHub API and refreshed hourly.{' '}
          <a
            href="https://github.com/MohitKB22"
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent"
          >
            github.com/MohitKB22
          </a>
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {tiles.map((tile) => (
          <div key={tile.label} className="flex flex-col bg-card p-5">
            <dt className="order-2 mt-1 text-[0.8125rem] text-muted">{tile.label}</dt>
            <dd className="order-1 font-mono text-2xl font-medium text-ink tabular-nums">
              {tile.value}
            </dd>
          </div>
        ))}
      </dl>

      {stats.topLanguages.length > 0 ? (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-ink">Primary languages by repository</h3>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {stats.topLanguages.map((language) => (
              <li key={language.name}>
                <Badge size="md">
                  {language.name}: {language.count}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

/** Placeholder shown while the GitHub fetch resolves, so it never blocks the page. */
export function GitHubStatsSkeleton() {
  return (
    <div className="card-surface p-6 sm:p-8" aria-hidden>
      <div className="h-5 w-40 rounded bg-[var(--panel-3)]" />
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-line p-5">
            <div className="h-7 w-12 rounded bg-[var(--panel-3)]" />
            <div className="mt-2 h-3 w-24 rounded bg-[var(--panel-2)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
