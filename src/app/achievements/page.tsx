import { Suspense } from 'react';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { PageHeader } from '@/components/layout/page-header';
import { SectionHeading } from '@/components/ui/section-heading';
import { Achievements } from '@/components/sections/achievements';
import { Certifications } from '@/components/sections/certifications';
import { GitHubStats, GitHubStatsSkeleton } from '@/components/sections/github-stats';
import { CallToAction } from '@/components/sections/cta';
import { JsonLd } from '@/components/ui/json-ld';

export const metadata = buildMetadata({
  title: 'Achievements',
  path: '/achievements',
  description:
    'A research thesis on human-compatible AI, a published paper, five deployed AI applications, the PRIVIA 1.0.0 release, and certifications from DataCamp, Anthropic Academy and Coursera.',
});

export default function AchievementsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Achievements', href: '/achievements' }])} />

      <PageHeader
        title="Achievements"
        description="What was accomplished and why it matters, with a link to the work wherever it is public."
        breadcrumbs={[{ name: 'Achievements', href: '/achievements' }]}
      />

      <div className="flex flex-col gap-28 pt-12 pb-4 sm:gap-32">
        <section aria-label="Highlights" className="container-page space-y-6">
          <Achievements />
          <Suspense fallback={<GitHubStatsSkeleton />}>
            <GitHubStats />
          </Suspense>
        </section>

        <section aria-labelledby="certifications-heading" className="container-page">
          <SectionHeading
            id="certifications-heading"
            title="Certifications and courses"
            description="Completed programmes and course badges, grouped by where they were earned."
          />
          <div className="mt-10">
            <Certifications />
          </div>
        </section>

        <CallToAction />
      </div>
    </>
  );
}
