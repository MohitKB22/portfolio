import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { portfolio } from '@/data';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { PageHeader } from '@/components/layout/page-header';
import { SectionHeading } from '@/components/ui/section-heading';
import { ExperienceTimeline } from '@/components/sections/experience-timeline';
import { EducationTimeline } from '@/components/sections/education-timeline';
import { Certifications } from '@/components/sections/certifications';
import { CallToAction } from '@/components/sections/cta';
import { JsonLd } from '@/components/ui/json-ld';
import { Button } from '@/components/ui/button';

export const metadata = buildMetadata({
  title: 'About',
  path: '/about',
  description:
    'Mohit Barse is an AI Engineer in Pune, India, interested in generative AI, RAG, agentic workflows, backend engineering and Forward Deployed Engineering.',
});

const { profile } = portfolio;

export default function AboutPage() {
  const facts = [
    { label: 'Based in', value: profile.location },
    { label: 'Timezone', value: profile.timezone },
    { label: 'Languages', value: profile.languages.join(', ') },
    { label: 'Open to', value: profile.availability.detail },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'About', href: '/about' }])} />

      <PageHeader
        title="About me"
        description={profile.about[0]}
        breadcrumbs={[{ name: 'About', href: '/about' }]}
      />

      <div className="flex flex-col gap-28 pt-14 pb-4 sm:gap-32">
        <section aria-label="Background" className="container-page">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.375rem] border border-line bg-surface">
                <Image
                  src={profile.avatarLocal}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="(min-width: 1024px) 28vw, 90vw"
                  className="object-cover"
                />
              </div>
              <dl className="mt-8 max-w-sm divide-y divide-line border-y border-line">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-3.5"
                  >
                    <dt className="text-[0.8125rem] text-subtle">{fact.label}</dt>
                    <dd className="text-[0.9375rem] text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <div className="reveal space-y-6 text-[1.0625rem] leading-[1.75] text-muted">
                {profile.about.slice(1).map((paragraph) => (
                  <p key={paragraph} className="max-w-[64ch]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="reveal mt-14 text-xl font-semibold text-ink">What I care about</h2>
              <ul className="reveal mt-5 space-y-3 border-l-2 border-brand/60 pl-5">
                {profile.principles.map((principle) => (
                  <li key={principle} className="text-[1.0625rem] leading-relaxed text-ink/90">
                    {principle}
                  </li>
                ))}
              </ul>

              <h2 className="reveal mt-14 text-xl font-semibold text-ink">Where I focus</h2>
              <dl className="reveal mt-5 space-y-6">
                {profile.focusAreas.map((area) => (
                  <div key={area.title}>
                    <dt className="text-base font-medium text-ink">{area.title}</dt>
                    <dd className="mt-1.5 max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted">
                      {area.description}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-12 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/projects">
                    See the projects <ArrowRight aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/blog/human-compatible-ai">Read my thesis article</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="experience-heading" className="container-page">
          <SectionHeading
            id="experience-heading"
            title="Experience"
            description="Three internships across data analytics, LLM evaluation and Python backend engineering."
          />
          <div className="mt-12 max-w-3xl">
            <ExperienceTimeline />
          </div>
        </section>

        <section aria-labelledby="education-heading" className="container-page">
          <SectionHeading id="education-heading" title="Education" />
          <div className="mt-10 max-w-4xl">
            <EducationTimeline />
          </div>
        </section>

        <section aria-labelledby="certifications-heading" className="container-page">
          <SectionHeading
            id="certifications-heading"
            title="Certifications and courses"
            description="Completed programmes and course badges."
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
