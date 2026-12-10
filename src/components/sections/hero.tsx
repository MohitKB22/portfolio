import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { linksVerified, liveProjects, portfolio } from '@/data';
import { hostingProvider } from '@/lib/hosting';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { AvailabilityPill } from '@/components/ui/availability-pill';
import { SocialByName } from '@/components/ui/icons';
import { DecodeText, TargetingCursor, TiltPanel } from '@/components/motion/hero-effects';
import { AgentRun } from './agent-run';

const { profile, social } = portfolio;
const heroSocial = social.filter((entry) => entry.icon !== 'leetcode');

/**
 * The headline sits under the name as a subheading. Each sentence ("Building
 * AI.", "Deploying Solutions.", ...) is kept whole, so a narrow screen wraps
 * between sentences, never inside one.
 */
function Subheading({ text }: { text: string }) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  return sentences.map((sentence, index) => (
    <span key={`${sentence}-${index}`}>
      {index > 0 ? ' ' : null}
      <span className="whitespace-nowrap">{sentence.trim()}</span>
    </span>
  ));
}

/**
 * Proof that the work runs somewhere: every deployed project in one strip,
 * each link opened and checked on `linksVerified`.
 */
function LiveSystems() {
  return (
    <aside
      aria-labelledby="live-systems-heading"
      className="mt-16 border-y border-line py-6 lg:mt-20"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <h2
          id="live-systems-heading"
          className="shrink-0 text-sm font-semibold text-ink [font-stretch:100%]"
        >
          Live right now
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:flex lg:flex-1 lg:justify-between lg:gap-5">
          {liveProjects.map((project) => (
            <li key={project.slug}>
              <a
                href={project.demo ?? project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col pl-4"
              >
                <span aria-hidden className="live-dot absolute top-[0.45rem] left-0 !size-1.5" />
                <span className="inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap text-ink transition-colors group-hover:text-ice">
                  {project.title}
                  <ArrowUpRight aria-hidden className="size-3.5 text-subtle group-hover:text-ice" />
                </span>
                <span className="text-[0.8125rem] whitespace-nowrap text-muted">
                  {hostingProvider(project.demo ?? '')}
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-subtle">
        Every link opened and checked on{' '}
        <time dateTime={linksVerified}>{formatDate(linksVerified)}</time>. Free-tier hosts sleep
        when idle, so a first visit can take up to a minute to load.
      </p>
    </aside>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative pt-28 pb-4 sm:pt-32 lg:pt-36">
      <div className="container-page">
        <TargetingCursor>
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="enter">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
                <div className="flex items-center gap-3.5">
                  <span className="relative size-[3.25rem] shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface">
                    <Image
                      src={profile.avatar}
                      alt={`Portrait of ${profile.name}`}
                      fill
                      priority
                      sizes="52px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span className="text-[0.9375rem] font-medium text-ice">{profile.title}</span>
                </div>
                <AvailabilityPill />
              </div>

              <h1
                id="hero-heading"
                aria-label={profile.name}
                className="mt-10 text-[2.5rem] leading-none font-bold tracking-[-0.03em] text-ink [font-stretch:var(--stretch-hero)] sm:text-[3rem] lg:mt-12 lg:text-[3.25rem]"
              >
                <DecodeText text={profile.name} />
              </h1>
              <p className="text-shine mt-4 max-w-[30em] text-xl leading-snug font-semibold tracking-[-0.01em] [font-stretch:112%] sm:text-[1.375rem] lg:text-2xl">
                <Subheading text={profile.headline} />
              </p>

              <p className="mt-6 max-w-[36em] text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
                {profile.intro}
              </p>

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
                  <MapPin className="size-4 text-ice" aria-hidden />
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

            <div className="enter" style={{ animationDelay: '120ms' }}>
              <TiltPanel>
                <AgentRun />
              </TiltPanel>
            </div>
          </div>
        </TargetingCursor>

        <LiveSystems />
      </div>
    </section>
  );
}
