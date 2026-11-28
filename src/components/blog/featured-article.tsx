import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import type { Post } from '@/lib/blog';
import { portfolio } from '@/data';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

/** The thesis article, with the thesis itself one click away. */
export function FeaturedArticle({ post }: { post: Post }) {
  const { thesis } = portfolio;

  return (
    <article
      aria-labelledby={`featured-post-${post.slug}`}
      className="card-surface reveal overflow-hidden"
    >
      <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-sm font-medium text-violet">Featured article</p>
          <h3
            id={`featured-post-${post.slug}`}
            className="mt-3 max-w-[30ch] text-[1.625rem] leading-tight font-semibold text-ink sm:text-[1.875rem]"
          >
            <Link href={`/blog/${post.slug}`} className="hover:text-violet">
              {post.title}
            </Link>
          </h3>
          <p className="mt-4 max-w-[60ch] text-[1.0625rem] leading-relaxed text-muted">
            {post.description}
          </p>

          <p className="mt-5 text-[0.8125rem] text-subtle">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden> · </span>
            <span className="sr-only">, </span>
            {post.readingTime}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-2.5">
            <Button asChild>
              <Link href={`/blog/${post.slug}`}>
                Read the article <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <a href={thesis.url} target="_blank" rel="noopener noreferrer">
                <FileText aria-hidden /> Read the thesis <ArrowUpRight aria-hidden />
                <span className="sr-only">(PDF on Google Drive, opens in a new tab)</span>
              </a>
            </Button>
          </div>
        </div>

        <div className="border-t border-line bg-surface/60 p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
          <p className="text-sm text-subtle">The thesis behind it</p>
          <p className="mt-2 text-lg font-semibold text-ink">{thesis.title}</p>
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{thesis.subtitle}</p>
          <p className="mt-3 text-[0.8125rem] text-subtle">
            {thesis.author}, {thesis.date}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {thesis.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-[0.8125rem] text-muted">{fact.label}</dt>
                <dd className="order-1 font-mono text-2xl font-medium text-ink tabular-nums">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs leading-relaxed text-subtle">
            Experiments are proposed, not run on real AI systems; the five simulation studies check
            the thesis&apos;s own models.
          </p>
        </div>
      </div>
    </article>
  );
}
