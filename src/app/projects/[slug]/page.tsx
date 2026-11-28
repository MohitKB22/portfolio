import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug, getRelatedProjects, linksVerified, projects } from '@/data';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, projectJsonLd } from '@/lib/jsonld';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { JsonLd } from '@/components/ui/json-ld';
import { ProjectCard } from '@/components/projects/project-card';
import { ProjectLinks } from '@/components/projects/project-links';
import { ProjectMetrics } from '@/components/projects/project-metrics';
import { CallToAction } from '@/components/sections/cta';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return buildMetadata({ title: 'Project not found', noIndex: true });

  return buildMetadata({
    title: project.title,
    description: project.tagline,
    path: `/projects/${project.slug}`,
    tags: project.stack,
  });
}

function Bullets({ items, tone = 'brand' }: { items: string[]; tone?: 'brand' | 'accent' }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 text-[1.0625rem] leading-relaxed text-muted">
          <span
            aria-hidden
            className={
              tone === 'brand'
                ? 'mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-brand'
                : 'mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-brand-accent'
            }
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(slug, 3);
  const sections = [
    { id: 'problem', label: 'Problem' },
    { id: 'solution', label: 'Solution' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'implementation', label: 'Technical implementation' },
    { id: 'results', label: 'Results' },
  ];

  return (
    <>
      <JsonLd data={projectJsonLd(slug)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Projects', href: '/projects' },
          { name: project.title, href: `/projects/${project.slug}` },
        ])}
      />

      <article>
        <header className="container-page pt-32 pb-14 sm:pt-36">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[0.8125rem] text-subtle transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden /> All projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="text-sm text-violet">{project.category}</span>
            {project.demo ? (
              <Badge variant="success">
                <span aria-hidden className="size-1.5 rounded-full bg-teal" />
                {project.demoLabel === 'Live demo' ? 'Live' : 'Released'}
              </Badge>
            ) : (
              <Badge variant="outline">Source code only</Badge>
            )}
          </div>

          <h1 className="mt-4 max-w-4xl text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.03em] sm:text-[3.25rem]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">{project.tagline}</p>

          <ProjectLinks project={project} showCaseStudy={false} className="mt-9" />
          {project.demo ? (
            <p className="mt-3 max-w-[70ch] text-[0.8125rem] leading-relaxed text-subtle">
              {project.demoNote ? `${project.demoNote} ` : ''}Link checked on{' '}
              {formatDate(linksVerified)}.
            </p>
          ) : null}

          {project.metrics.length > 0 ? (
            <ProjectMetrics
              metrics={project.metrics}
              size="lg"
              className="mt-12 max-w-3xl border-t border-line pt-8"
            />
          ) : null}
        </header>

        <div className="container-page">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20">
            <div className="min-w-0 space-y-16">
              <section
                id="problem"
                aria-labelledby="problem-heading"
                className="reveal scroll-mt-28"
              >
                <h2 id="problem-heading" className="text-2xl font-semibold text-ink">
                  Problem
                </h2>
                <p className="mt-4 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-muted">
                  {project.problem}
                </p>
              </section>

              <section
                id="solution"
                aria-labelledby="solution-heading"
                className="reveal scroll-mt-28"
              >
                <h2 id="solution-heading" className="text-2xl font-semibold text-ink">
                  Solution
                </h2>
                <p className="mt-4 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-muted">
                  {project.solution}
                </p>
                <h3 className="mt-8 text-base font-semibold text-ink">Key features</h3>
                <Bullets items={project.features} />
              </section>

              <section
                id="architecture"
                aria-labelledby="architecture-heading"
                className="reveal scroll-mt-28"
              >
                <h2 id="architecture-heading" className="text-2xl font-semibold text-ink">
                  Architecture
                </h2>
                <ul className="mt-6 overflow-hidden rounded-[1.375rem] border border-line">
                  {project.architecture.map((layer) => (
                    <li
                      key={layer.layer}
                      className="grid gap-1 border-line bg-card px-5 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 [&:not(:first-child)]:border-t"
                    >
                      <p className="text-[0.9375rem] font-medium text-ink">{layer.layer}</p>
                      <p className="text-[0.9375rem] leading-relaxed text-muted">{layer.detail}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section
                id="implementation"
                aria-labelledby="implementation-heading"
                className="reveal scroll-mt-28"
              >
                <h2 id="implementation-heading" className="text-2xl font-semibold text-ink">
                  Technical implementation
                </h2>
                <Bullets items={project.highlights} tone="accent" />
              </section>

              <section
                id="results"
                aria-labelledby="results-heading"
                className="reveal scroll-mt-28"
              >
                <h2 id="results-heading" className="text-2xl font-semibold text-ink">
                  Results
                </h2>
                <p className="mt-4 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-muted">
                  {project.results}
                </p>
                {project.limitations.length > 0 ? (
                  <>
                    <h3 className="mt-8 text-base font-semibold text-ink">Known limitations</h3>
                    <Bullets items={project.limitations} />
                  </>
                ) : null}
              </section>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-label="On this page">
                <h2 className="text-sm font-medium text-ink">On this page</h2>
                <ul className="mt-3 space-y-2 border-l border-line">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="-ml-px block border-l border-transparent pl-4 text-[0.9375rem] text-muted hover:border-brand hover:text-ink"
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <h2 className="mt-10 text-sm font-medium text-ink">Technology</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Badge size="md">{tech}</Badge>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 text-sm font-medium text-ink">Repository</h2>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent mt-2 inline-block font-mono text-[0.8125rem] break-all"
              >
                {project.repo}
              </a>
            </aside>
          </div>
        </div>

        {related.length > 0 ? (
          <section aria-labelledby="related-heading" className="container-page mt-28">
            <h2 id="related-heading" className="text-xl font-semibold text-ink">
              Related projects
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((entry) => (
                <li key={entry.slug}>
                  <ProjectCard project={entry} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-28">
          <CallToAction />
        </div>
      </article>
    </>
  );
}
