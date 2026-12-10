import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { portfolio } from '@/data';
import { SocialByName } from '@/components/ui/icons';
import { BackToTop } from './back-to-top';

const { profile, navigation, social } = portfolio;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-28 border-t border-line">
      <div className="container-page py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-[0.625rem] border-[1.5px] border-ice text-sm font-extrabold text-ice [font-stretch:125%]">
                {profile.initials}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-base font-bold text-ink [font-stretch:118%]">
                  {profile.name}
                </span>
                <span className="text-[0.8125rem] text-ice">{profile.title}</span>
              </span>
            </Link>
            <p className="mt-5 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted">
              {profile.tagline}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4 text-ice" aria-hidden />
              {profile.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-medium text-ink">Pages</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[0.9375rem] text-muted hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/experience" className="text-[0.9375rem] text-muted hover:text-ink">
                  Experience
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-medium text-ink">Elsewhere</h2>
            <ul className="mt-4 space-y-2.5">
              {social.map((item) => {
                const external = !item.url.startsWith('mailto:');
                return (
                  <li key={item.name}>
                    <a
                      href={item.url}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2.5 text-[0.9375rem] text-muted hover:text-ink"
                    >
                      <SocialByName name={item.icon} className="size-4" />
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[0.8125rem] text-subtle">
            © {year} {profile.name}. Built with Next.js and TypeScript.
          </p>
          <div className="flex items-center gap-5 text-[0.8125rem]">
            <a href="/rss.xml" className="text-subtle hover:text-ink">
              RSS
            </a>
            <a href="/sitemap.xml" className="text-subtle hover:text-ink">
              Sitemap
            </a>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
