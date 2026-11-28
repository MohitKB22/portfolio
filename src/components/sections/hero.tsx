import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { linksVerified, liveProjects, portfolio } from '@/data';
import { hostingProvider } from '@/lib/hosting';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { AvailabilityPill } from '@/components/ui/availability-pill';
import { SocialByName } from '@/components/ui/icons';

const { profile, social } = portfolio;
const heroSocial = social.filter((entry) => entry.icon !== 'leetcode');

/**
 * Proof that the work runs somewhere: every deployed project, each link opened
 * and checked on `linksVerified`. This is the one deliberate visual accent on
 * the page; the rest of the hero stays typographic.
 */
function LiveSystems() {
  return (
    <aside aria-labelledby="live-systems-heading" className="card-surface p-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 pt-4 pb-3">
        <h2 id="live-systems-heading" className="text-[0.9375rem] font-semibold text-ink">
          Deployed and open to try
        </h2>
        <span className="text-xs text-subtle">
          Checked <time dateTime={linksVerified}>{formatDate(linksVerified)}</time>
        </span>
      </div>

      <ul className="flex flex-col">
        {liveProjects.map((project) => (
          <li key={project.slug}>
            <a
              href={project.demo ?? project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl px-4 py-3 transition-colors hover:bg-[var(--panel-2)]"
            >
              <span aria-hidden className="live-dot" />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.9375rem] font-medium text-ink">{project.title}</span>
                <span className="block truncate text-[0.8125rem] text-muted">
                  {project.demoLabel === 'Live demo' ? 'Live demo' : 'Desktop app downloads'} on{' '}
                  {hostingProvider(project.demo ?? '')}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 shrink-0 text-subtle transition-colors group-hover:text-brand-accent"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="px-4 pt-2 pb-4 text-xs leading-relaxed text-subtle">
        Free-tier hosts sleep when idle, so a first visit can take up to a minute to load.
      </p>
    </aside>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative pt-28 pb-6 sm:pt-32 lg:pt-36">
      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-14">
          <div className="enter">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <div className="flex items-center gap-3.5">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface">
                  <Image
                    src={profile.avatar}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-lg font-semibold text-ink">{profile.name}</span>
                  <span className="text-[0.9375rem] text-violet">{profile.title}</span>
                </span>
              </div>
              <AvailabilityPill />
            </div>

            <h1
              id="hero-heading"
              className="mt-10 max-w-[19ch] text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.03em] text-ink sm:text-[3.5rem] lg:text-[4rem]"
            >
              {profile.headline}
            </h1>

            <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-muted">{profile.intro}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/projects">
                  View projects <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-violet" aria-hidden />
                {profile.location}
              </span>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {heroSocial.map((entry) => {
                  const external = !entry.url.startsWith('mailto:');
                  return (
                    <li key={entry.name}>
                      <a
                        href={entry.url}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                      >
                        <SocialByName name={entry.icon} className="size-4" />
                        {entry.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="enter lg:pt-24" style={{ animationDelay: '120ms' }}>
            <LiveSystems />
          </div>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-[1.375rem] border border-line bg-line sm:grid-cols-3">
          {profile.focusAreas.map((area) => (
            <li key={area.title} className="bg-night p-6 sm:p-7">
              <h2 className="text-base font-semibold text-ink">{area.title}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{area.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
