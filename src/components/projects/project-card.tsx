import Link from 'next/link';
import type { Project } from '@/data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ProjectLinks } from './project-links';
import { ProjectMetrics } from './project-metrics';

/** Compact project summary for grids. The title link covers the whole card. */
export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <article
      className={cn(
        'card-surface card-interactive group relative flex h-full flex-col p-6 sm:p-7',
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[0.8125rem] text-subtle">{project.category}</span>
        {project.demo ? (
          <Badge variant="success" className="ml-auto">
            <span aria-hidden className="size-1.5 rounded-full bg-teal" />
            Live
          </Badge>
        ) : null}
      </div>

      <h3 className="mt-3 text-xl leading-snug font-semibold text-ink">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-accent"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{project.tagline}</p>

      <ProjectMetrics
        metrics={project.metrics}
        showNotes={false}
        className="mt-6 border-t border-line pt-5"
      />

      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${project.title} technology`}>
        {project.stack.slice(0, 5).map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
        {project.stack.length > 5 ? (
          <li>
            <Badge variant="outline">+{project.stack.length - 5} more</Badge>
          </li>
        ) : null}
      </ul>

      <div className="mt-auto pt-7">
        <ProjectLinks project={project} showCaseStudy={false} size="sm" />
      </div>
    </article>
  );
}
