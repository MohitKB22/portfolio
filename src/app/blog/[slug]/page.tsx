import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog';
import { extractHeadings } from '@/lib/mdx';
import { buildMetadata } from '@/lib/seo';
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/jsonld';
import { siteConfig } from '@/lib/site';
import { portfolio } from '@/data';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { JsonLd } from '@/components/ui/json-ld';
import { MdxContent } from '@/components/blog/mdx-content';
import { TableOfContents } from '@/components/blog/table-of-contents';
import { ShareLinks } from '@/components/blog/share-links';
import { PostCard } from '@/components/blog/post-card';
import { CallToAction } from '@/components/sections/cta';

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return buildMetadata({ title: 'Article not found', noIndex: true });

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
    tags: post.tags,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const related = getRelatedPosts(slug, 3);
  const url = `${siteConfig.url}/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          date: post.date,
          slug: post.slug,
          tags: post.tags,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Blog', href: '/blog' },
          { name: post.title, href: `/blog/${post.slug}` },
        ])}
      />

      <article className="pt-32 sm:pt-36">
        <header className="container-page">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[0.8125rem] text-subtle transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden /> All articles
          </Link>

          <p className="mt-8 text-sm text-violet">{post.category}</p>

          <h1 className="mt-3 max-w-[24ch] text-[2.25rem] leading-[1.1] font-semibold tracking-[-0.025em] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted">{post.description}</p>

          {post.sourceUrl ? (
            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-xl border border-line-strong bg-surface px-4 py-3 text-[0.9375rem] text-ink transition-colors hover:border-brand/55"
            >
              <FileText className="size-5 text-violet" aria-hidden />
              <span>{post.sourceLabel ?? 'Read the source'}</span>
              <ArrowUpRight className="size-4 text-subtle" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-b border-line pb-8">
            <p className="text-[0.8125rem] text-subtle">
              {portfolio.profile.name}
              <span aria-hidden> · </span>
              <span className="sr-only">, </span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden> · </span>
              <span className="sr-only">, </span>
              {post.readingTime}
            </p>
            <ShareLinks title={post.title} url={url} />
          </div>
        </header>

        <div className="container-page mt-12">
          <div className="grid gap-14 lg:grid-cols-[1fr_16rem] lg:gap-16">
            <div className="min-w-0">
              <MdxContent source={post.content} />

              {post.sourceUrl ? (
                <div className="mt-14 rounded-[1.375rem] border border-line bg-surface p-6">
                  <p className="text-[0.9375rem] text-muted">
                    This article summarises ideas from a longer document. The source is the
                    reference for every claim above.
                  </p>
                  <a
                    href={post.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-accent mt-3 inline-flex items-center gap-1.5 text-[0.9375rem]"
                  >
                    {post.sourceLabel ?? 'Read the source'}
                    <ArrowUpRight className="size-4" aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              ) : null}

              <ul
                className="mt-10 flex flex-wrap gap-1.5 border-t border-line pt-8"
                aria-label="Tags"
              >
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <Badge size="md">{tag}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <TableOfContents headings={headings} />
            </aside>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="container-page mt-28">
            <h2 className="font-display text-xl font-semibold text-ink">Related reading</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((entry) => (
                <PostCard key={entry.slug} post={entry} />
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-28">
          <CallToAction />
        </div>
      </article>
    </>
  );
}
