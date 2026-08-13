import type { Metadata } from 'next';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { getAllCaseStudies, getCaseStudy } from '@/lib/content';
import { estimateReadingMinutes } from '@/lib/reading-time';
import { createMetadata } from '@/lib/seo';
import { formatIsoDate } from '@/lib/utils';

export const metadata: Metadata = createMetadata({
  title: 'Case Studies',
  description:
    'Debug methodology narratives — symptom, first hypothesis, evidence, root cause, and fix — for specific verification failures, with client identity, architecture, and exact metrics stripped.',
  path: '/work/case-studies',
});

export default function CaseStudiesIndexPage() {
  // getAllCaseStudies() already excludes draft: true entries, so the two
  // frontmatter-only stubs never reach this list.
  const caseStudies = getAllCaseStudies();

  return (
    <>
      <Section>
        <Container size="narrow">
          <PageHeader
            eyebrow="Work"
            title="Case studies"
            description="Debug methodology narratives, each in five parts: symptom, first hypothesis and why it was wrong, evidence, root cause, and the fix with its regression guard. Where a section isn't yet written, it's a visible TODO rather than filler."
          />
          <p className="mt-6">
            <Link
              href="/work"
              className="text-accent-strong focus-visible:outline-accent font-semibold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              ← Back to Work
            </Link>
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container size="narrow">
          <div className="grid gap-6">
            {caseStudies.map((caseStudy) => {
              const record = getCaseStudy(caseStudy.slug);
              const minutes = record
                ? estimateReadingMinutes(record.content)
                : undefined;

              return (
                <Card key={caseStudy.slug} as="article" className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-accent font-mono text-xs tracking-[0.14em] uppercase">
                      {formatIsoDate(caseStudy.date)}
                    </p>
                    {minutes ? (
                      <>
                        <span className="text-muted" aria-hidden>
                          ·
                        </span>
                        <p className="text-muted text-xs">{minutes} min read</p>
                      </>
                    ) : null}
                  </div>
                  <h2 className="text-foreground mt-3 text-xl font-semibold sm:text-2xl">
                    <Link
                      href={`/work/case-studies/${caseStudy.slug}`}
                      className="hover:text-accent-strong focus-visible:outline-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {caseStudy.title}
                    </Link>
                  </h2>
                  <p className="text-muted mt-3 leading-7">
                    {caseStudy.summary}
                  </p>
                  {caseStudy.tags.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {caseStudy.tags.map((tag) => (
                        <li key={tag}>
                          <Badge variant="tag">{tag}</Badge>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
