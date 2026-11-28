import portfolioJson from './portfolio.json';
import projectsJson from './projects.json';
import {
  portfolioSchema,
  projectsSchema,
  type ArchivedRepo,
  type Portfolio,
  type Project,
} from './schema';

/** Parses content at module evaluation so bad data fails `next build`. */
function parseOrThrow<T>(
  label: string,
  result: { success: boolean; data?: T; error?: unknown },
): T {
  if (!result.success) {
    console.error(`[content] ${label} failed validation\n`, result.error);
    throw new Error(`Invalid ${label} — see the validation error above.`);
  }
  return result.data as T;
}

export const portfolio: Portfolio = parseOrThrow(
  'portfolio.json',
  portfolioSchema.safeParse(portfolioJson),
);

const projectContent = parseOrThrow('projects.json', projectsSchema.safeParse(projectsJson));

export const projects: Project[] = projectContent.projects;

/** Repositories kept on GitHub but not written up as case studies. */
export const archivedRepos: ArchivedRepo[] = projectContent.archive;

/** ISO date on which every live-demo URL was last opened and checked. */
export const linksVerified: string = projectContent.linksVerified;

/** The homepage shows exactly these, in file order. */
export const featuredProjects: Project[] = projects.filter((p) => p.featured);

export const liveProjects: Project[] = projects.filter((p) => p.demo);

/** Categories in the order they first appear, so the filter reads like the list. */
export const projectCategories: string[] = Array.from(new Set(projects.map((p) => p.category)));

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string, limit = 3): Project[] {
  const current = getProjectBySlug(slug);
  if (!current) return projects.slice(0, limit);
  const sameCategory = projects.filter((p) => p.slug !== slug && p.category === current.category);
  const rest = projects.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

/**
 * Resolves a skill's evidence entries. Entries that match a project slug become
 * links to that case study; anything else (an internship, a course) is text.
 */
export function resolveEvidence(evidence: string[]): { label: string; href: string | null }[] {
  return evidence.map((entry) => {
    const project = getProjectBySlug(entry);
    return project
      ? { label: project.title, href: `/projects/${project.slug}` }
      : { label: entry, href: null };
  });
}

export * from './schema';
