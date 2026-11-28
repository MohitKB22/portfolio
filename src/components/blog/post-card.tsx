import Link from 'next/link';
import type { Post } from '@/lib/blog';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="card-surface card-interactive group relative flex h-full flex-col p-6 sm:p-7">
      <p className="text-[0.8125rem] text-subtle">{post.category}</p>

      <h3 className="mt-3 text-lg leading-snug font-semibold text-ink">
        <Link
          href={`/blog/${post.slug}`}
          className="after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-accent"
        >
          {post.title}
        </Link>
      </h3>

      <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">{post.description}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
        {post.tags.slice(0, 3).map((tag) => (
          <li key={tag}>
            <Badge>{tag}</Badge>
          </li>
        ))}
      </ul>

      <p className="mt-5 border-t border-line pt-4 text-[0.8125rem] text-subtle">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden> · </span>
        <span className="sr-only">, </span>
        {post.readingTime}
      </p>
    </article>
  );
}
