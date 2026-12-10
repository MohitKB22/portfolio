import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { portfolio } from '@/data';
import { Button } from '@/components/ui/button';
import { SocialByName } from '@/components/ui/icons';

export function CallToAction() {
  const { profile } = portfolio;

  return (
    <section aria-labelledby="cta-heading" className="container-page">
      <div className="reveal relative overflow-hidden rounded-[1.375rem] border border-line bg-surface px-6 py-12 sm:px-12 sm:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_18rem_at_0%_0%,var(--ice-wash),transparent_70%)]"
        />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2
              id="cta-heading"
              className="text-[1.75rem] leading-tight font-bold tracking-[-0.025em] sm:text-[2.25rem]"
            >
              Have a problem worth building for?
            </h2>
            <p className="mt-4 max-w-[60ch] text-[1.0625rem] leading-relaxed text-muted">
              {profile.availability.detail} Email is the quickest way to reach me.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                Send a message <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={`mailto:${profile.email}`}>
                <SocialByName name="mail" /> Email me
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
