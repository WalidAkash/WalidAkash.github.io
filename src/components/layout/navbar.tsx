'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { DownloadIcon } from '@/components/icons/download-icon';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { navItems, siteConfig } from '@/config/site';
import { cn, withBasePath } from '@/lib/utils';

/** Strip trailing slash so `/about/` matches `/about`. */
function normalizePath(path: string): string {
  return path === '/' ? '/' : path.replace(/\/+$/, '');
}

export function Navbar() {
  const rawPathname = usePathname();
  const pathname = normalizePath(rawPathname);
  const [isOpen, setIsOpen] = useState(false);
  const resumeHref = withBasePath('/sayeed_cv.pdf');

  return (
    <header className="border-line bg-background/90 sticky top-0 z-50 border-b backdrop-blur-xl">
      <div
        className="from-accent/12 to-accent/12 pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r via-transparent"
        aria-hidden
      />
      <nav
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="text-foreground focus-visible:outline-accent font-mono text-xs font-semibold tracking-[0.22em] uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-sm"
          onClick={() => setIsOpen(false)}
        >
          {siteConfig.author}
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={cn(
                'text-muted hover:text-foreground focus-visible:outline-accent flex items-center gap-2 px-2.5 py-2 text-sm transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
                pathname === item.href &&
                  'border-accent text-foreground bg-surface/70 border-l-2',
              )}
            >
              <span className="text-muted font-mono text-[10px] leading-none tracking-normal tabular-nums opacity-70">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={resumeHref}
            download
            className="border-accent bg-accent text-background hover:border-accent-strong hover:bg-accent-strong focus-visible:outline-accent hidden items-center gap-2 border px-4 py-2 text-sm font-semibold transition duration-200 ease-out hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 active:translate-y-0 md:inline-flex"
          >
            <DownloadIcon size="sm" />
            Resume
          </a>

          <ThemeToggle />

          <button
            type="button"
            className="border-line bg-surface focus-visible:outline-accent flex h-10 w-10 flex-col items-center justify-center gap-1.5 border transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="bg-foreground h-0.5 w-5" />
            <span className="bg-foreground h-0.5 w-5" />
            <span className="bg-foreground h-0.5 w-5" />
          </button>
        </div>
      </nav>

      {isOpen ? (
        <div
          id="mobile-navigation"
          className="border-line bg-background/98 border-t px-5 py-4 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={cn(
                  'focus-visible:outline-accent flex items-center gap-3 py-3 text-base transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
                  pathname === item.href
                    ? 'text-foreground border-accent bg-surface/60 border-l-2 pl-3'
                    : 'text-muted hover:text-foreground pl-3',
                )}
                onClick={() => setIsOpen(false)}
              >
                <span className="text-muted font-mono text-xs tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </Link>
            ))}

            <a
              href={resumeHref}
              download
              className="border-accent bg-accent text-background hover:bg-accent-strong focus-visible:outline-accent mt-2 flex items-center justify-center gap-2 border py-3 text-center text-base font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              onClick={() => setIsOpen(false)}
            >
              <DownloadIcon size="sm" />
              Download Resume
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
