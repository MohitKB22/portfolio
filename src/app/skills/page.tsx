import { portfolio } from '@/data';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { PageHeader } from '@/components/layout/page-header';
import { SkillsGrid } from '@/components/sections/skills-grid';
import { CallToAction } from '@/components/sections/cta';
import { JsonLd } from '@/components/ui/json-ld';
import { SkillLevelIndicator } from '@/components/ui/skill-level';
import type { SkillLevel } from '@/data';

export const metadata = buildMetadata({
  title: 'Skills',
  path: '/skills',
  description:
    'Technical skills across generative AI, RAG, agentic workflows, Python and FastAPI backends, machine learning and deployment, each linked to the projects that use it.',
});

const LEVEL_ORDER: SkillLevel[] = ['core', 'proficient', 'working'];

export default function SkillsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Skills', href: '/skills' }])} />

      <PageHeader
        title="Skills"
        description="Grouped around AI engineering and forward deployed work. Instead of percentages, each skill has a level and links to the projects where it was used."
        breadcrumbs={[{ name: 'Skills', href: '/skills' }]}
      />

      <div className="flex flex-col gap-28 pt-12 pb-4 sm:gap-32">
        <section aria-label="Skill levels" className="container-page">
          <dl className="grid gap-px overflow-hidden rounded-[1.375rem] border border-line bg-line sm:grid-cols-3">
            {LEVEL_ORDER.map((level) => (
              <div key={level} className="bg-night p-5 sm:p-6">
                <dt>
                  <SkillLevelIndicator level={level} />
                </dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                  {portfolio.skillLevels[level].description}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <SkillsGrid />
          </div>
        </section>

        <CallToAction />
      </div>
    </>
  );
}
