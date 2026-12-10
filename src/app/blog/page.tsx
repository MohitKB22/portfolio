import { getAllPosts, getCategories, getPostBySlug } from '@/lib/blog';
import { portfolio } from '@/data';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { PageHeader } from '@/components/layout/page-header';
import { BlogIndex } from '@/components/blog/blog-index';
import { FeaturedArticle } from '@/components/blog/featured-article';
import { CallToAction } from '@/components/sections/cta';
import { JsonLd } from '@/components/ui/json-ld';

export const metadata = buildMetadata({
  title: 'Blog',
  path: '/blog',
  description:
    'Writing by Mohit Barse on human-compatible AI, retrieval-augmented generation, LLM evaluation, guardrails and the engineering around production AI.',
});

export default function BlogPage() {
  const featured = getPostBySlug(portfolio.thesis.articleSlug);
  const posts = getAllPosts().filter((post) => post.slug !== featured?.slug);
  const categories = getCategories().filter((entry) =>
    posts.some((post) => post.category === entry.name),
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Blog', href: '/blog' }])} />

      <PageHeader
        title="Blog"
        description="Research and notes on building AI systems that people can trust and use."
        breadcrumbs={[{ name: 'Blog', href: '/blog' }]}
      />

      <div className="flex flex-col gap-24 pt-12 pb-4 sm:gap-28">
        {featured ? (
          <section aria-label="Featured article" className="container-page">
            <FeaturedArticle post={featured} />
          </section>
        ) : null}

        {posts.length > 0 ? (
          <section aria-labelledby="all-articles-heading" className="container-page">
            <h2 id="all-articles-heading" className="text-xl font-semibold text-ink">
              More articles
            </h2>
            <div className="mt-6">
              <BlogIndex posts={posts} categories={categories} />
            </div>
          </section>
        ) : null}

        <CallToAction />
      </div>
    </>
  );
}
