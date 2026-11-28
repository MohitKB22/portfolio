'use client';

import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }}
      className="group inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-[0.8125rem] text-muted transition-colors hover:border-brand/55 hover:text-ink"
    >
      Back to top
      <ArrowUp className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
