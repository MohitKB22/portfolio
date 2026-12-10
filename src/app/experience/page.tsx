import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { PageHeader } from '@/components/layout/page-header';
import { SectionHeading } from '@/components/ui/section-heading';
import { ExperienceTimeline } from '@/components/sections/experience-timeline';
import { EducationTimeline } from '@/components/sections/education-timeline';
import { CallToAction } from '@/components/sections/cta';
import { JsonLd } from '@/components/ui/json-ld';

export const metadata = buildMetadata({
  title: 'Experience',
  path: '/experience',
  description:
    "Mohit Barse's experience: Python full stack development at QSpiders, AI/ML engineering at Labmentix and data analytics at Codon's Technologies.",
});

export default function ExperiencePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Experience', href: '/experience' }])} />

      <PageHeader
        title="Experience"
        description="Three internships across data analytics, LLM evaluation and Python backend engineering, newest first."
        breadcrumbs={[{ name: 'Experience', href: '/experience' }]}
      />

      <div className="flex flex-col gap-28 pt-14 pb-4 sm:gap-32">
        <section aria-label="Roles" className="container-page">
          <div className="max-w-3xl">
            <ExperienceTimeline />
          </div>
        </section>

        <section aria-labelledby="education-heading" className="container-page">
          <SectionHeading id="education-heading" title="Education" />
          <div className="mt-10 max-w-4xl">
            <EducationTimeline />
          </div>
        </section>

        <CallToAction />
      </div>
    </>
  );
}
