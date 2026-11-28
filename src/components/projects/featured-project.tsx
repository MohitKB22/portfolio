import type { Project } from '@/data';
import { Badge } from '@/components/ui/badge';
import { ProjectLinks } from './project-links';
import { ProjectMetrics } from './project-metrics';

/**
 * A featured project as a short case study: what was wrong, what was built,
 * how it holds up, and the proof (metrics, stack, live link).
 */
export function FeaturedProject({ project }: { project: Project }) {
  const headingId = `featured-${project.slug}`;

  return (
    <article aria-labelledby={headingId} className="card-surface reveal overflow-hidden">
      <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[0.8125rem] text-subtle">{project.category}</span>
            {project.demo ? (
              <Badge variant="success">
                <span aria-hidden className="size-1.5 rounded-full bg-teal" />
                {project.demoLabel === 'Live demo' ? 'Live' : 'Released'}
              </Badge>
            ) : null}
          </div>

          <h3 id={headingId} className="mt-3 text-[1.75rem] leading-tight font-semibold text-ink">
            {project.title}
          </h3>
          <p className="mt-2 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink/85">
            {project.tagline}
          </p>

          <dl className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-8">
            <div>
              <dt className="text-sm font-medium text-violet">Problem</dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-violet">What I built</dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                {project.solution}
              </dd>
            </div>
          </dl>

          <ProjectLinks project={project} className="mt-9" />
          {project.demoNote ? (
            <p className="mt-3 text-[0.8125rem] text-subtle">{project.demoNote}</p>
          ) : null}
        </div>

        <div className="border-t border-line bg-surface/60 p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
          <ProjectMetrics metrics={project.metrics} size="lg" />

          <h4 className="mt-9 text-sm font-medium text-ink">Key features</h4>
          <ul className="mt-3 space-y-2.5">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted">
                <span aria-hidden className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-brand" />
                {feature}
              </li>
            ))}
          </ul>

          <h4 className="mt-8 text-sm font-medium text-ink">Engineering highlights</h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.slice(0, 2).map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
              >
                <span
                  aria-hidden
                  className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-brand-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-wrap gap-1.5" aria-label={`${project.title} technology`}>
            {project.stack.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
