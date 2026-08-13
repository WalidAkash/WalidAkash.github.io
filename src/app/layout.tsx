import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import type { ReactNode } from 'react';

import { VercelAnalytics } from '@/components/analytics';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { JsonLd } from '@/components/seo/json-ld';
import { createSiteMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { buildPersonSchema } from '@/lib/structured-data';
import { withBasePath } from '@/lib/utils';
import './globals.css';

const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = createSiteMetadata();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e6eae3' },
    { media: '(prefers-color-scheme: dark)', color: '#080b09' },
  ],
};

function ThemeScript() {
  const code = `
    (function() {
      try {
        var stored = window.localStorage.getItem('${siteConfig.themeStorageKey}');
        var theme = stored === 'light' || stored === 'dark' ? stored : 'light';
        document.documentElement.classList.toggle('dark', theme === 'dark');
        document.documentElement.dataset.theme = theme;
      } catch (_) {}
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="shortcut icon" href={withBasePath('/favicon.svg')} />
        <link
          rel="icon"
          href={withBasePath('/favicon.svg')}
          type="image/svg+xml"
        />
        <link rel="apple-touch-icon" href={withBasePath('/favicon.svg')} />
        <JsonLd data={buildPersonSchema()} />
        <ThemeScript />
      </head>
      <body
        className={`${sans.variable} ${mono.variable} antialiased`}
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="bg-surface text-foreground focus-visible:outline-accent sr-only fixed top-4 left-4 z-[60] border px-4 py-2 focus:not-sr-only focus:outline focus:outline-2 focus:outline-offset-4"
        >
          Skip to main content
        </a>
        <div className="document-shell flex min-h-screen flex-col">
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <VercelAnalytics />
      </body>
    </html>
  );
}
