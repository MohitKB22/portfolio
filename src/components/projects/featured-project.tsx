import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data';
import { hostingProvider } from '@/lib/hosting';
import { Badge } from '@/components/ui/badge';
import { ProjectSchematic } from './project-schematic';

/**
 * A featured project as one row of the console: a drawing of what it does,
 * what it is, and its readings (verified figures only), with the way in.
 * The case study carries the problem, the build and the limits.
 */
export function FeaturedProject({ project }: { project: Project }) {
  const headingId = `featured-${project.slug}`;
  const where = project.demo
    ? `${project.demoLabel === 'Live demo' ? 'Live demo' : 'Website and downloads'} on ${hostingProvider(project.demo)}`
    : null;

  return (
    <article
      aria-labelledby={headingId}
      className="card-surface reveal grid gap-7 p-5 sm:p-7 lg:grid-cols-[15rem_minmax(0,1fr)_18.5rem] lg:items-center lg:gap-10 lg:py-7 lg:pr-8 lg:pl-6"
    >
      <ProjectSchematic slug={project.slug} className="h-40 lg:h-44" />

      <div>
        {where ? (
          <p className="flex items-center gap-2 text-[0.8125rem] text-teal">
            <span aria-hidden className="size-1.5 rounded-full bg-teal" />
            {where}
          </p>
        ) : (
          <p className="text-[0.8125rem] text-subtle">{project.category}</p>
        )}
        <h3
          id={headingId}
          className="mt-2 text-2xl leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[1.625rem]"
        >
          <Link href={`/projects/${project.slug}`} className="hover:text-ice">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted sm:text-base">
          {project.tagline}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} technology`}>
          {project.stack.slice(0, 6).map((tech) => (
            <li key={tech}>
              <Badge size="md">{tech}</Badge>
            </li>
          ))}
        </ul>
      </div>

      <div>
        {project.metrics.length > 0 ? (
          <dl className="flex flex-col">
            {project.metrics.slice(0, 3).map((metric) => (
              <div
                key={metric.label}
                className="flex items-baseline justify-between gap-4 border-b border-dashed border-line-strong py-2.5 first:pt-0"
              >
                <dt className="text-[0.8125rem] text-muted">{metric.label}</dt>
                <dd className="font-mono text-xl font-medium text-ice tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ice hover:underline hover:underline-offset-4"
            >
              {project.demoLabel === 'Live demo' ? 'Open demo' : 'Downloads'}
              <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-muted hover:text-ink"
          >
            Case study <ArrowRight aria-hidden className="size-4" />
            <span className="sr-only">: {project.title}</span>
          </Link>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-ink"
          >
            Source
            <span className="sr-only"> code for {project.title} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
