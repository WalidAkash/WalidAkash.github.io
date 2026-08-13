import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Prose } from '@/components/content/prose';
import { JsonLd } from '@/components/seo/json-ld';
import { Badge } from '@/components/ui/badge';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { getAllCaseStudies, getCaseStudy } from '@/lib/content';
import { compileMdx } from '@/lib/compile-mdx';
import { estimateReadingMinutes } from '@/lib/reading-time';
import { createMetadata } from '@/lib/seo';
import { buildArticleSchema } from '@/lib/structured-data';
import { formatIsoDate } from '@/lib/utils';
// Aliased: `useMDXComponents` is MDX's naming convention, not a React hook,
// but it matches the `use*` pattern eslint-plugin-react-hooks checks for —
// calling it from an async server component otherwise trips
// `react-hooks/rules-of-hooks` on a false positive.
import { useMDXComponents as getMdxComponents } from '@/mdx-components';

type CaseStudyPageParams = {
  params: Promise<{ slug: string }>;
};

// Static export requires every dynamic route to be enumerated up front.
// getAllCaseStudies() already excludes draft: true, so the two
// frontmatter-only stubs never get a static page generated for them.
export function generateStaticParams() {
  return getAllCaseStudies().map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageParams): Promise<Metadata> {
  const { slug } = await params;
  const record = getCaseStudy(slug);

  if (!record || record.frontmatter.draft) {
    return {};
  }

  return createMetadata({
    title: record.frontmatter.title,
    description: record.frontmatter.summary,
    path: `/work/case-studies/${slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageParams) {
  const { slug } = await params;
  const record = getCaseStudy(slug);

  // Defensive: getCaseStudy() doesn't filter drafts (only getAllCaseStudies()
  // does), so a direct draft slug is rejected here too, even though static
  // export never builds a page for it in the first place.
  if (!record || record.frontmatter.draft) {
    notFound();
  }

  const { frontmatter, content } = record;
  const body = await compileMdx(content, getMdxComponents());
  const minutes = estimateReadingMinutes(content);

  const articleSchema = buildArticleSchema({
    title: frontmatter.title,
    description: frontmatter.summary,
    slug: `/work/case-studies/${frontmatter.slug}`,
    datePublished: frontmatter.date,
    tags: frontmatter.tags,
  });

  return (
    <>
      <JsonLd data={articleSchema} />

      <Section>
        <Container size="narrow">
          <PageHeader
            eyebrow="Case study"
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
              href="/work/case-studies"
              className="text-accent-strong focus-visible:outline-accent font-semibold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              ← Back to Case studies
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
