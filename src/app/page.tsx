import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { featuredProjects, getProjectBySlug, portfolio, projects } from '@/data';
import { formatMonth } from '@/lib/utils';
import { buildMetadata } from '@/lib/seo';
import { Hero } from '@/components/sections/hero';
import { ArchitectureDiagram } from '@/components/sections/architecture-diagram';
import { TestsChart, type TestRow } from '@/components/sections/tests-chart';
import { SkillsMap, type MapGroup, type MapTarget } from '@/components/sections/skills-map';
import { CareerTrajectory, type Stop } from '@/components/sections/career-trajectory';
import { CallToAction } from '@/components/sections/cta';
import { FeaturedProject } from '@/components/projects/featured-project';
import { FeaturedArticle } from '@/components/blog/featured-article';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';

export const metadata = buildMetadata({ path: '/' });

/** Test counts per project, from metrics whose label names tests ("Python tests", "Tests"). */
function testRows(): TestRow[] {
  return projects
    .map((project) => {
      let frontend = 0;
      let other = 0;
      for (const metric of project.metrics) {
        if (!/\btests\b/i.test(metric.label)) continue;
        const value = Number(metric.value.replace(/[^0-9]/g, ''));
        if (!Number.isFinite(value) || value <= 0) continue;
        if (/frontend/i.test(metric.label)) frontend += value;
        else other += value;
      }
      return { slug: project.slug, title: project.title, frontend, other };
    })
    .filter((row) => row.frontend + row.other > 0)
    .sort((a, b) => b.frontend + b.other - (a.frontend + a.other));
}

/** Skill groups and everything their evidence points to, in a stable order. */
function skillsData(): { groups: MapGroup[]; targets: MapTarget[] } {
  const groups: MapGroup[] = portfolio.skillGroups.map((group) => ({
    id: group.id,
    name: group.name,
    skills: group.skills.map((skill) => ({
      name: skill.name,
      level: skill.level,
      evidence: skill.evidence,
    })),
  }));
  const used = new Set(groups.flatMap((group) => group.skills.flatMap((skill) => skill.evidence)));
  const projectTargets: MapTarget[] = projects
    .filter((project) => used.has(project.slug))
    .map((project) => ({
      id: project.slug,
      label: project.title,
      href: `/projects/${project.slug}`,
    }));
  const otherTargets: MapTarget[] = Array.from(used)
    .filter((id) => !getProjectBySlug(id))
    .map((id) => ({ id, label: id, href: null }));
  return { groups, targets: [...projectTargets, ...otherTargets] };
}

/** Education start, then each role in the order it began. */
function careerStops(): Stop[] {
  const education = portfolio.education[0];
  const roles = [...portfolio.experience].sort((a, b) => a.start.localeCompare(b.start));
  return [
    ...(education
      ? [
          {
            date: education.start,
            title: `Started ${education.degree}`,
            detail: education.field,
            current: false,
          },
        ]
      : []),
    ...roles.map((role) => ({
      date: formatMonth(role.start),
      title: role.role,
      detail: role.company,
      current: role.end === null,
    })),
  ];
}

export default function HomePage() {
  const { profile, thesis } = portfolio;
  const featuredPost = getPostBySlug(thesis.articleSlug) ?? getAllPosts()[0];

  return (
    <div className="flex flex-col gap-28 pb-4 sm:gap-36">
      <Hero />

      <section id="projects" aria-labelledby="selected-work-heading" className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="selected-work-heading"
            title="Selected work"
            description="Three systems that show the whole job: a real problem, an architecture that holds up, and a deployment someone can open."
          />
          <Button asChild variant="secondary" className="shrink-0">
            <Link href="/projects">
              All {projects.length} projects <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>

        <div className="mt-12 flex flex-col gap-6">
          {featuredProjects.map((project) => (
            <FeaturedProject key={project.slug} project={project} />
          ))}
        </div>

        <ArchitectureDiagram className="mt-6" />
      </section>

      <section id="about" aria-labelledby="about-heading" className="container-page">
        <SectionHeading id="about-heading" title="How I work" />
        <ul className="reveal mt-10 grid gap-x-8 gap-y-9 border-t border-line pt-9 sm:grid-cols-2 lg:grid-cols-4">
          {profile.principles.map((principle, index) => (
            <li key={principle} className="text-lg leading-snug font-medium text-ink">
              <span
                aria-hidden
                className={`mb-5 block h-[3px] w-6 rounded-full ${index === 0 ? 'bg-amber' : 'bg-ice'}`}
              />
              {principle}
            </li>
          ))}
        </ul>

        <TestsChart rows={testRows()} className="reveal mt-14" />

        <ul className="reveal mt-16 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-3">
          {profile.focusAreas.map((area) => (
            <li key={area.title} className="bg-surface p-6 sm:p-7">
              <h3 className="text-base font-semibold text-ink">{area.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{area.description}</p>
            </li>
          ))}
        </ul>
        <Button asChild variant="link" className="mt-8">
          <Link href="/about">
            More about me <ArrowRight aria-hidden />
          </Link>
        </Button>
      </section>

      <section id="skills" aria-labelledby="skills-heading" className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="skills-heading"
            title="Skills"
            description="Pick a skill to see the projects, internships and courses it comes from."
          />
          <Button asChild variant="secondary" className="shrink-0">
            <Link href="/skills">
              All skills <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <div className="card-surface reveal mt-12 p-6 sm:p-8">
          <SkillsMap {...skillsData()} />
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-heading" className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="experience-heading"
            title="Experience"
            description={profile.about[1]}
          />
          <Button asChild variant="secondary" className="shrink-0">
            <Link href="/experience">
              Full experience <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <CareerTrajectory stops={careerStops()} className="mt-14 lg:mt-24 lg:mb-8" />
      </section>

      {featuredPost ? (
        <section id="writing" aria-labelledby="writing-heading" className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="writing-heading"
              title="Writing"
              description="Research and notes on building AI that people can trust."
            />
            <Button asChild variant="secondary" className="shrink-0">
              <Link href="/blog">
                All articles <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="mt-12">
            <FeaturedArticle post={featuredPost} />
          </div>
        </section>
      ) : null}

      <CallToAction />
    </div>
  );
}
