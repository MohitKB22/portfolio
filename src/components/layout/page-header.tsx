import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { name: string; href: string }[];
}

export function PageHeader({ eyebrow, title, description, breadcrumbs = [] }: PageHeaderProps) {
  return (
    <header className="container-page pt-32 pb-4 sm:pt-36">
      {breadcrumbs.length > 0 ? (
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-subtle">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.href} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5" aria-hidden />
                {index === breadcrumbs.length - 1 ? (
                  <span aria-current="page" className="text-muted">
                    {crumb.name}
                  </span>
                ) : (
                  <Link href={crumb.href} className="transition-colors hover:text-ink">
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
    </header>
  );
}
