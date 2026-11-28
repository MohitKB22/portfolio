'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Post } from '@/lib/blog';
import { PostCard } from './post-card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export function BlogIndex({
  posts,
  categories,
}: {
  posts: Post[];
  categories: { name: string; count: number }[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category !== 'All' && post.category !== category) return false;
      if (!needle) return true;
      return (
        post.title.toLowerCase().includes(needle) ||
        post.description.toLowerCase().includes(needle) ||
        post.tags.some((tag) => tag.toLowerCase().includes(needle)) ||
        post.content.toLowerCase().includes(needle)
      );
    });
  }, [posts, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[{ name: 'All', count: posts.length }, ...categories].map((entry) => (
            <button
              key={entry.name}
              type="button"
              aria-pressed={category === entry.name}
              onClick={() => setCategory(entry.name)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                category === entry.name
                  ? 'border-brand/60 bg-brand/15 text-ink'
                  : 'border-line text-muted hover:border-line-strong hover:text-ink',
              )}
            >
              {entry.name} <span className="text-subtle">({entry.count})</span>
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
            placeholder="Search articles…"
            aria-label="Search articles"
            className="h-11 pl-11"
          />
        </div>
      </div>

      <p className="mt-5 text-[0.8125rem] text-subtle" aria-live="polite">
        Showing {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-[1.375rem] border border-dashed border-line-strong px-6 py-14 text-center">
          <p className="text-[0.9375rem] text-muted">No article matches that search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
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
