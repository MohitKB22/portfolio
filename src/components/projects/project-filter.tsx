'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Project } from '@/data';
import { ProjectCard } from './project-card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export function ProjectFilter({
  projects,
  categories,
}: {
  projects: Project[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (active !== 'All' && project.category !== active) return false;
      if (!needle) return true;
      return [project.title, project.tagline, project.problem, project.solution, ...project.stack]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [projects, active, query]);

  const tabs = ['All', ...categories];

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {tabs.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                active === category
                  ? 'border-brand/60 bg-brand/15 text-ink'
                  : 'border-line text-muted hover:border-line-strong hover:text-ink',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle"
            aria-hidden
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or technology"
            aria-label="Search projects"
            className="h-11 pl-11"
          />
        </div>
      </div>

      <p className="mt-5 text-[0.8125rem] text-subtle" aria-live="polite">
        Showing {filtered.length} of {projects.length} projects
        {active !== 'All' ? ` in ${active}` : ''}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-[1.375rem] border border-dashed border-line-strong px-6 py-14 text-center">
          <p className="text-[0.9375rem] text-muted">
            No project matches “{query}”{active !== 'All' ? ` in ${active}` : ''}.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActive('All');
            }}
            className="mt-4 text-sm font-medium text-brand-accent hover:underline"
          >
            Clear search and filter
          </button>
        </div>
      )}
    </div>
  );
}
