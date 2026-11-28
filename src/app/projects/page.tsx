import { ArrowUpRight } from 'lucide-react';
import { archivedRepos, linksVerified, liveProjects, projectCategories, projects } from '@/data';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, projectsCollectionJsonLd } from '@/lib/jsonld';
import { formatDate } from '@/lib/utils';
import { PageHeader } from '@/components/layout/page-header';
import { ProjectFilter } from '@/components/projects/project-filter';
import { CallToAction } from '@/components/sections/cta';
import { SectionHeading } from '@/components/ui/section-heading';
import { JsonLd } from '@/components/ui/json-ld';

export const metadata = buildMetadata({
  title: 'Projects',
  path: '/projects',
  description:
    'Case studies of AI systems by Mohit Barse: an AI agent control plane, a local-first desktop assistant, LLM inference observability, a SOC pipeline, evaluation gates and more.',
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={projectsCollectionJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Projects', href: '/projects' }])} />

      <PageHeader
        title="Projects"
        description={`${projects.length} case studies, ${liveProjects.length} of them deployed. Live links were last opened and checked on ${formatDate(linksVerified)}.`}
        breadcrumbs={[{ name: 'Projects', href: '/projects' }]}
      />

      <div className="flex flex-col gap-28 pt-12 pb-4 sm:gap-32">
        <section aria-label="Case studies" className="container-page">
          <ProjectFilter projects={projects} categories={projectCategories} />
        </section>

        <section id="more" aria-labelledby="more-heading" className="container-page">
          <SectionHeading
            id="more-heading"
            title="More on GitHub"
            description="Earlier projects and experiments, without full write-ups. Each links to its repository."
          />
          <ul className="mt-10 grid border-t border-line md:grid-cols-2 md:gap-x-10">
            {archivedRepos.map((repo) => (
              <li key={repo.repo} className="border-b border-line">
                <a
                  href={repo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 py-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="text-base font-medium text-ink group-hover:text-brand-accent">
                        {repo.name}
                      </span>
                      <span className="text-[0.8125rem] text-subtle">{repo.language}</span>
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">
                      {repo.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-subtle group-hover:text-brand-accent"
                  />
                  <span className="sr-only">(GitHub, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <CallToAction />
      </div>
    </>
  );
}
