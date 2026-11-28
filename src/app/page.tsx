import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { featuredProjects, portfolio, projects } from '@/data';
import { buildMetadata } from '@/lib/seo';
import { Hero } from '@/components/sections/hero';
import { ExperienceTimeline } from '@/components/sections/experience-timeline';
import { CallToAction } from '@/components/sections/cta';
import { FeaturedProject } from '@/components/projects/featured-project';
import { FeaturedArticle } from '@/components/blog/featured-article';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';

export const metadata = buildMetadata({ path: '/' });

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
      </section>

      <section id="about" aria-labelledby="about-heading" className="container-page">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading id="about-heading" title="How I work" />
            <div className="reveal mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-muted">
              <p>{profile.about[1]}</p>
              <p>{profile.about[2]}</p>
            </div>
            <ul className="reveal mt-8 space-y-3 border-l-2 border-brand/60 pl-5">
              {profile.principles.map((principle) => (
                <li key={principle} className="text-[0.9375rem] leading-relaxed text-ink/90">
                  {principle}
                </li>
              ))}
            </ul>
            <Button asChild variant="link" className="mt-8">
              <Link href="/about">
                More about me <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>

          <div>
            <SectionHeading id="experience-heading" title="Experience" />
            <div className="mt-8">
              <ExperienceTimeline compact />
            </div>
            <Button asChild variant="link" className="mt-8">
              <Link href="/experience">
                Full experience <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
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
