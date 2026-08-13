import type { Metadata } from 'next';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import {
  getAllCaseStudies,
  getAllPosts,
  getCaseStudy,
  getPost,
} from '@/lib/content';
import { estimateReadingMinutes } from '@/lib/reading-time';
import { createMetadata } from '@/lib/seo';
import { formatIsoDate } from '@/lib/utils';

export const metadata: Metadata = createMetadata({
  title: 'Writing',
  description:
    'Long-form technical writing — case studies and standalone posts on RISC-V verification, FPGA emulation, and hardware debug methodology.',
  path: '/writing',
});

type WritingEntry = {
  kind: 'Case study' | 'Post';
  slug: string;
  href: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  minutes: number | undefined;
};

/**
 * Merges two content sources into one date-sorted list: standalone posts
 * (`getAllPosts()` — zero exist yet) and case studies whose `surfaces`
 * array includes `'writing'`. A merged entry that originated as a case
 * study still links to its canonical `/work/case-studies/[slug]` URL, not a
 * duplicate `/writing/[slug]` route — posts and case studies are different
 * content types that happen to share this index.
 */
function buildWritingEntries(): WritingEntry[] {
  const posts: WritingEntry[] = getAllPosts().map((post) => {
    const record = getPost(post.slug);

    return {
      kind: 'Post',
      slug: post.slug,
      href: `/writing/${post.slug}`,
      title: post.title,
      summary: post.summary,
      date: post.date,
      tags: post.tags,
      minutes: record ? estimateReadingMinutes(record.content) : undefined,
    };
  });

  const caseStudyEntries: WritingEntry[] = getAllCaseStudies()
    .filter((caseStudy) => caseStudy.surfaces.includes('writing'))
    .map((caseStudy) => {
      const record = getCaseStudy(caseStudy.slug);

      return {
        kind: 'Case study',
        slug: caseStudy.slug,
        href: `/work/case-studies/${caseStudy.slug}`,
        title: caseStudy.title,
        summary: caseStudy.summary,
        date: caseStudy.date,
        tags: caseStudy.tags,
        minutes: record ? estimateReadingMinutes(record.content) : undefined,
      };
    });

  return [...posts, ...caseStudyEntries].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0,
  );
}

export default function WritingIndexPage() {
  const entries = buildWritingEntries();
  const postCount = getAllPosts().length;

  return (
    <>
      <Section>
        <Container size="narrow">
          <PageHeader
            eyebrow="Writing"
            title="Writing"
            description="Case studies and standalone technical writing, sorted by date."
          />
          {postCount === 0 ? (
            <p className="text-muted mt-6 text-sm leading-6">
              No standalone written posts are published yet — the entry below is
              a case study that also surfaces here because its content is
              written for both audiences.
            </p>
          ) : null}
        </Container>
      </Section>

      <Section className="pt-0">
        <Container size="narrow">
          <div className="grid gap-6">
            {entries.map((entry) => (
              <Card key={entry.href} as="article" className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="stamp">{entry.kind}</Badge>
                  <p className="text-accent font-mono text-xs tracking-[0.14em] uppercase">
                    {formatIsoDate(entry.date)}
                  </p>
                  {entry.minutes ? (
                    <>
                      <span className="text-muted" aria-hidden>
                        ·
                      </span>
                      <p className="text-muted text-xs">
                        {entry.minutes} min read
                      </p>
                    </>
                  ) : null}
                </div>
                <h2 className="text-foreground mt-3 text-xl font-semibold sm:text-2xl">
                  <Link
                    href={entry.href}
                    className="hover:text-accent-strong focus-visible:outline-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {entry.title}
                  </Link>
                </h2>
                <p className="text-muted mt-3 leading-7">{entry.summary}</p>
                {entry.tags.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <li key={tag}>
                        <Badge variant="tag">{tag}</Badge>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
