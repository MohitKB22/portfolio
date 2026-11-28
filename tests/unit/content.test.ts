import { describe, expect, it } from 'vitest';
import {
  archivedRepos,
  featuredProjects,
  getProjectBySlug,
  getRelatedProjects,
  linksVerified,
  portfolio,
  projectCategories,
  projects,
  resolveEvidence,
} from '@/data';
import { getPostBySlug } from '@/lib/blog';
import { contactFormSchema, portfolioSchema, projectSchema } from '@/data/schema';

describe('portfolio content', () => {
  it('validates against the schema', () => {
    expect(() => portfolioSchema.parse(portfolio)).not.toThrow();
  });

  it('uses the new professional title and location', () => {
    expect(portfolio.profile.title).toBe('AI Engineer & FDE Enthusiast');
    expect(portfolio.profile.location).toBe('Pune, Maharashtra, India');
    expect(portfolio.profile.headline).toBe(
      'Building intelligent AI systems and turning complex problems into production-ready solutions.',
    );
  });

  it('has no resume download anywhere in the content', () => {
    expect(JSON.stringify(portfolio).toLowerCase()).not.toMatch(/resume\.pdf|download resume/);
  });

  it('navigates to exactly the agreed sections', () => {
    expect(portfolio.navigation.map((item) => item.label)).toEqual([
      'Home',
      'About',
      'Projects',
      'Skills',
      'Achievements',
      'Blog',
      'Contact',
    ]);
  });

  it('orders experience newest first with one current role', () => {
    const starts = portfolio.experience.map((role) => role.start);
    expect([...starts].sort().reverse()).toEqual(starts);
    expect(portfolio.experience.filter((role) => role.current)).toHaveLength(1);
  });

  it('backs every skill with evidence that resolves', () => {
    for (const group of portfolio.skillGroups) {
      for (const skill of group.skills) {
        expect(skill.evidence.length).toBeGreaterThan(0);
        for (const entry of skill.evidence) {
          // Anything slug-shaped must be a real project; prose (an internship) is allowed.
          if (/^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry)) {
            expect(getProjectBySlug(entry), `${skill.name} → ${entry}`).toBeDefined();
          }
        }
        expect(resolveEvidence(skill.evidence)).toHaveLength(skill.evidence.length);
      }
    }
  });

  it('links the thesis article to a published post and the thesis document', () => {
    expect(portfolio.thesis.url).toMatch(/^https:\/\/drive\.google\.com\/file\/d\//);
    const post = getPostBySlug(portfolio.thesis.articleSlug);
    expect(post?.sourceUrl).toBe(portfolio.thesis.url);
  });

  it('points internal achievement links at pages that exist', () => {
    for (const achievement of portfolio.achievements) {
      if (!achievement.href?.startsWith('/')) continue;
      const [, section, slug] = achievement.href.split('/');
      if (section === 'blog' && slug) expect(getPostBySlug(slug)).toBeDefined();
      if (section === 'projects' && slug) expect(getProjectBySlug(slug)).toBeDefined();
    }
  });
});

describe('projects', () => {
  it('validates every project', () => {
    for (const project of projects) {
      expect(() => projectSchema.parse(project)).not.toThrow();
    }
  });

  it('has unique slugs', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it('features exactly three projects on the homepage', () => {
    expect(featuredProjects).toHaveLength(3);
  });

  it('only lists live links over https, each with a label', () => {
    for (const project of projects.filter((p) => p.demo)) {
      expect(project.demo).toMatch(/^https:\/\//);
      expect(project.demoLabel).toBeTruthy();
    }
    expect(linksVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('points every project at its own GitHub repository', () => {
    for (const project of projects) {
      expect(project.github).toBe(`https://github.com/${project.repo}`);
    }
  });

  it('keeps archived repositories separate from case studies', () => {
    const caseStudyRepos = new Set(projects.map((p) => p.repo.toLowerCase()));
    for (const repo of archivedRepos) {
      expect(caseStudyRepos.has(repo.repo.toLowerCase())).toBe(false);
      expect(repo.github).toBe(`https://github.com/${repo.repo}`);
    }
  });

  it('derives categories without duplicates', () => {
    expect(new Set(projectCategories).size).toBe(projectCategories.length);
  });

  it('returns related projects excluding the current one', () => {
    const slug = projects[0]!.slug;
    const related = getRelatedProjects(slug, 3);
    expect(related).toHaveLength(3);
    expect(related.some((p) => p.slug === slug)).toBe(false);
  });
});

describe('contact form schema', () => {
  const valid = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    subject: 'Role enquiry',
    message: 'I would like to talk about an AI engineering role on our platform team.',
  };

  it('accepts a valid submission', () => {
    expect(contactFormSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects a malformed email', () => {
    expect(contactFormSchema.safeParse({ ...valid, email: 'nope' }).success).toBe(false);
  });

  it('rejects a short message', () => {
    expect(contactFormSchema.safeParse({ ...valid, message: 'hi' }).success).toBe(false);
  });

  it('rejects whitespace-only fields', () => {
    expect(contactFormSchema.safeParse({ ...valid, name: '   ' }).success).toBe(false);
  });

  it('rejects a filled honeypot', () => {
    expect(contactFormSchema.safeParse({ ...valid, honeypot: 'bot' }).success).toBe(false);
  });
});
