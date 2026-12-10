'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { portfolio } from '@/data';
import { useScrollState } from '@/hooks/use-scroll-state';
import { cn } from '@/lib/utils';
import { SocialByName } from '@/components/ui/icons';

const { navigation, profile, social } = portfolio;
const headerSocial = social.filter((item) => item.icon === 'github' || item.icon === 'linkedin');

export function Navbar() {
  const pathname = usePathname();
  const { scrolled } = useScrollState(16);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <span aria-hidden className="nav-signal" />
        <div
          className={cn(
            'border-b transition-colors duration-300',
            scrolled || open ? 'glass border-x-0 border-t-0' : 'border-transparent',
          )}
        >
          <nav
            aria-label="Primary"
            className="container-page flex h-16 items-center justify-between gap-6"
          >
            <Link
              href="/"
              className="flex shrink-0 items-center gap-3 rounded-lg"
              aria-label={`${profile.name}, home`}
            >
              <span className="grid size-9 place-items-center rounded-[0.625rem] border-[1.5px] border-ice text-[0.8125rem] font-extrabold text-ice [font-stretch:125%]">
                {profile.initials}
              </span>
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="text-[0.9375rem] font-bold text-ink [font-stretch:118%]">
                  {profile.name}
                </span>
                <span className="text-xs text-subtle">{profile.title}</span>
              </span>
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative block rounded-md px-3 py-2 text-sm transition-colors',
                        active ? 'text-ink' : 'text-muted hover:text-ink',
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={cn(
                          'absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-brand transition-opacity',
                          active ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5">
              {headerSocial.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} (opens in a new tab)`}
                  className="hidden size-9 place-items-center rounded-md text-muted transition-colors hover:bg-[var(--panel-2)] hover:text-ink md:grid"
                >
                  <SocialByName name={item.icon} className="size-[17px]" />
                </a>
              ))}

              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="grid size-10 place-items-center rounded-[0.625rem] border border-line-strong text-ink transition-colors hover:border-brand/55 lg:hidden"
              >
                {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-night/80 backdrop-blur-sm"
            />
            <motion.nav
              aria-label="Mobile"
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-4 top-20 rounded-[1.375rem] border border-line bg-surface p-2 shadow-[var(--shadow-lift)]"
            >
              <ul className="flex flex-col">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={cn(
                        'flex items-center gap-3 rounded-xl px-4 py-3 text-[0.9375rem] transition-colors',
                        isActive(item.href)
                          ? 'bg-brand/12 text-ink'
                          : 'text-muted hover:bg-[var(--panel-2)] hover:text-ink',
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          'size-1.5 rounded-full',
                          isActive(item.href) ? 'bg-brand' : 'bg-transparent',
                        )}
                      />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-2 flex items-center gap-2 border-t border-line px-2 pt-3 pb-1">
                {social.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target={item.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="grid size-10 place-items-center rounded-[0.625rem] border border-line text-muted transition-colors hover:border-brand/55 hover:text-ink"
                  >
                    <SocialByName name={item.icon} className="size-4" />
                  </a>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
