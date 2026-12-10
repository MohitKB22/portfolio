import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import type { Project } from '@/data';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * The actions every project offers, in one place so the wording never drifts:
 * a live link only when a deployment was verified, the repository always, and
 * the case study when the card is not already the case study.
 */
export function ProjectLinks({
  project,
  showCaseStudy = true,
  size = 'md',
  className,
}: {
  project: Project;
  showCaseStudy?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <div className={cn('relative z-10 flex flex-wrap items-center gap-2.5', className)}>
      {project.demo ? (
        <Button asChild size={size}>
          <a href={project.demo} target="_blank" rel="noopener noreferrer">
            {project.demoLabel ?? 'Live demo'}
            <ArrowUpRight aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Button>
      ) : null}
      <Button asChild size={size} variant="secondary">
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          <FaGithub aria-hidden />
          Source code
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Button>
      {showCaseStudy ? (
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex h-9 items-center gap-1.5 text-sm font-medium text-brand-accent hover:underline hover:underline-offset-4 sm:px-2"
        >
          Read the case study <ArrowRight className="size-4" aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}
