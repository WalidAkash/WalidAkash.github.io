import type { Metadata } from 'next';
import Link from 'next/link';

import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { createMetadata } from '@/lib/seo';
import { withBasePath } from '@/lib/utils';

type RedirectStubProps = {
  /** New path, e.g. '/work'. Used unwrapped for the `next/link` fallback. */
  to: string;
  /** Human label for the destination, e.g. 'Work'. */
  label: string;
};

/**
 * Static-export redirect stub for a route folded into the new IA.
 * `output: 'export'` cannot do server redirects, so this renders a
 * meta-refresh (React 19 hoists `<meta>` rendered anywhere in the tree into
 * `<head>`) plus a manual `next/link` fallback for anyone with JS or
 * meta-refresh disabled. Pair with `redirectMetadata()` for the route's
 * `metadata` export. Infrastructure, not a real page — kept minimal on
 * purpose, no Card/PageHeader treatment.
 */
export function RedirectStub({ to, label }: RedirectStubProps) {
  return (
    <Section>
      <Container size="narrow">
        <meta httpEquiv="refresh" content={`0;url=${withBasePath(to)}`} />
        <p className="text-muted text-lg leading-7">
          This page has moved to{' '}
          <Link
            href={to}
            className="text-accent-strong focus-visible:outline-accent font-semibold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {label}
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}

/** `noindex, follow` + canonical pointing at the new destination. */
export function redirectMetadata(to: string, label: string): Metadata {
  return {
    ...createMetadata({
      title: `Moved to ${label}`,
      description: `This page has moved to ${label}.`,
      path: to,
    }),
    robots: {
      index: false,
      follow: true,
    },
  };
}
