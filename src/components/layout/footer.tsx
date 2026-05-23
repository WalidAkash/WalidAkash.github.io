import Link from 'next/link';

import { DownloadIcon } from '@/components/icons/download-icon';
import { GitHubIcon } from '@/components/icons/github-icon';
import { LinkedInIcon } from '@/components/icons/linkedin-icon';
import { MailIcon } from '@/components/icons/mail-icon';
import { siteConfig } from '@/config/site';
import { cn, withBasePath } from '@/lib/utils';

const socialLinks = [
  { href: siteConfig.links.github, label: 'GitHub', icon: GitHubIcon },
  { href: siteConfig.links.linkedin, label: 'LinkedIn', icon: LinkedInIcon },
  { href: siteConfig.links.email, label: 'Email', icon: MailIcon },
].filter((link) => Boolean(link.href));

export function Footer() {
  return (
    <footer className="border-line bg-surface/30 border-t">
      <div className="text-muted mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-8 text-sm sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p
          className="font-mono text-xs tracking-wide uppercase opacity-90"
          suppressHydrationWarning
        >
          (c) {new Date().getFullYear()} {siteConfig.author}. Built for static
          deployment.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  'text-muted hover:text-foreground focus-visible:outline-accent inline-flex min-h-10 items-center gap-2 px-1 py-2 transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
                )}
              >
                <Icon size="sm" className="text-accent-strong" />
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
          <a
            href={withBasePath('/sayeed_cv.pdf')}
            download
            className={cn(
              'text-muted hover:text-foreground focus-visible:outline-accent inline-flex min-h-10 items-center gap-2 px-1 py-2 transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
            )}
          >
            <DownloadIcon size="sm" className="text-accent-strong" />
            <span className="font-medium">Resume</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
