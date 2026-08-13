import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Prose } from '@/components/content/prose';
import { JsonLd } from '@/components/seo/json-ld';
import { Badge } from '@/components/ui/badge';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { compileMdx } from '@/lib/compile-mdx';
import { getAllPosts, getPost } from '@/lib/content';
import { estimateReadingMinutes } from '@/lib/reading-time';
import { createMetadata } from '@/lib/seo';
import { buildArticleSchema } from '@/lib/structured-data';
import { formatIsoDate } from '@/lib/utils';
// Aliased: `useMDXComponents` is MDX's naming convention, not a React hook,
// but it matches the `use*` pattern eslint-plugin-react-hooks checks for —
// calling it from an async server component otherwise trips
// `react-hooks/rules-of-hooks` on a false positive.
import { useMDXComponents as getMdxComponents } from '@/mdx-components';

type WritingPostPageParams = {
  params: Promise<{ slug: string }>;
};

// Zero real posts exist yet, so this returns `[]`. Under `output: 'export'`,
// Next treats an empty `generateStaticParams()` result identically to a
// missing one and hard-fails the build ("Page ... is missing
// generateStaticParams()") unless `revalidate = 0` is set below, which opts
// the route out of that specific check. See the comment on `revalidate`.
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// Bypasses a static-export build check that otherwise hard-fails any
// dynamic route whose `generateStaticParams()` returns zero entries — see
// the comment above. Once a real post exists, `generateStaticParams()`
// returns a non-empty array and this route builds/exports it normally; this
// line only matters for the current zero-post state.
export const revalidate = 0;

export async function generateMetadata({
  params,
}: WritingPostPageParams): Promise<Metadata> {
  const { slug } = await params;
  const record = getPost(slug);

  if (!record || record.frontmatter.draft) {
    return {};
  }

  return createMetadata({
    title: record.frontmatter.title,
    description: record.frontmatter.summary,
    path: `/writing/${slug}`,
  });
}

export default async function WritingPostPage({
  params,
}: WritingPostPageParams) {
  const { slug } = await params;
  const record = getPost(slug);

  if (!record || record.frontmatter.draft) {
    notFound();
  }

  const { frontmatter, content } = record;
  const body = await compileMdx(content, getMdxComponents());
  const minutes = estimateReadingMinutes(content);

  const articleSchema = buildArticleSchema({
    title: frontmatter.title,
    description: frontmatter.summary,
    slug: `/writing/${frontmatter.slug}`,
    datePublished: frontmatter.date,
    tags: frontmatter.tags,
  });

  return (
    <>
      <JsonLd data={articleSchema} />

      <Section>
        <Container size="narrow">
          <PageHeader
            eyebrow="Writing"
            title={frontmatter.title}
            description={frontmatter.summary}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="text-accent font-mono text-xs tracking-[0.14em] uppercase">
              {formatIsoDate(frontmatter.date)}
            </p>
            <span className="text-muted" aria-hidden>
              ·
            </span>
            <p className="text-muted text-xs">{minutes} min read</p>
          </div>
          {frontmatter.tags.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {frontmatter.tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="tag">{tag}</Badge>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-6">
            <Link
              href="/writing"
              className="text-accent-strong focus-visible:outline-accent font-semibold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              ← Back to Writing
            </Link>
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container size="narrow">
          <Prose>{body}</Prose>
        </Container>
      </Section>
    </>
  );
}
