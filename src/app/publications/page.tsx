import type { Metadata } from 'next';

import { SectionHeading } from '@/components/home/section-heading';
import { CopyBibtexButton } from '@/components/content/copy-bibtex-button';
import { ExternalLinkIcon } from '@/components/icons/external-link-icon';
import { JsonLd } from '@/components/seo/json-ld';
import { ButtonLink } from '@/components/ui/button-link';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { siteConfig } from '@/config/site';
import {
  academicIdentityFields,
  bibtex,
  citationFields,
  publicationAuthors,
  publicationDoi,
  publicationDoiUrl,
  publicationSummary,
  publicationTitle,
  publicationVenue,
  publicationYear,
  relevanceBridge,
} from '@/config/publications';
import { createMetadata } from '@/lib/seo';
import { buildScholarlyArticleSchema } from '@/lib/structured-data';

export const metadata: Metadata = createMetadata({
  title: 'Publications',
  description:
    'Publications for Walid Bin Ataur Rahman Akash, including full citation, BibTeX, and academic identity links.',
  path: '/publications',
});

export default function PublicationsPage() {
  const { academicIds } = siteConfig;
  const hasAcademicIdentity = Object.values(academicIds).some(Boolean);

  const scholarlyArticleSchema = buildScholarlyArticleSchema({
    title: publicationTitle,
    authors: publicationAuthors,
    venue: publicationVenue,
    year: publicationYear,
    doi: publicationDoi,
    abstract: publicationSummary,
  });

  return (
    <>
      <JsonLd data={scholarlyArticleSchema} />

      <Section>
        <Container size="narrow">
          <PageHeader
            eyebrow="Publications"
            title="Publications"
            description="One undergraduate publication — full citation, BibTeX, and a link to the IEEE Xplore record."
          />
        </Container>
      </Section>

      <Section aria-labelledby="publications-citation-heading" className="pt-0">
        <Container size="narrow">
          <SectionHeading
            id="publications-citation-heading"
            level="h2"
            eyebrow="Citation"
            title="Improved channel model of UAV-to-UAV mmWave link"
          />

          <div className="border-line bg-surface/60 mt-8 border p-6 sm:p-8">
            <h3 className="text-foreground text-lg leading-snug font-semibold">
              {publicationTitle}
            </h3>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {citationFields.map((field) => (
                <div key={field.key}>
                  <dt className="text-muted font-mono text-xs font-semibold tracking-[0.1em] uppercase">
                    {field.label}
                  </dt>
                  <dd className="text-foreground mt-1 text-sm leading-6">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-muted border-line mt-6 border-t pt-6 leading-7">
              {publicationSummary}
            </p>

            <ButtonLink
              href={publicationDoiUrl}
              size="sm"
              variant="secondary"
              endIcon={<ExternalLinkIcon size="sm" className="opacity-70" />}
              className="mt-6"
            >
              View on IEEE Xplore
            </ButtonLink>
          </div>

          <p className="text-muted mt-6 leading-7">{relevanceBridge}</p>
        </Container>
      </Section>

      <Section
        aria-labelledby="publications-bibtex-heading"
        className="bg-surface/40"
      >
        <Container size="narrow">
          <SectionHeading
            id="publications-bibtex-heading"
            level="h2"
            eyebrow="BibTeX"
            title="BibTeX"
            description="A complete entry for what's known — conference proceedings don't carry volume/issue/page numbers, so those fields are omitted rather than left blank."
          />
          <div className="border-line bg-background relative mt-8 border">
            <CopyBibtexButton text={bibtex} />
            <pre className="overflow-x-auto p-6 pt-14 font-mono text-xs leading-6 sm:text-sm">
              <code>{bibtex}</code>
            </pre>
          </div>
        </Container>
      </Section>

      {hasAcademicIdentity && (
        <Section aria-labelledby="publications-identity-heading">
          <Container size="narrow">
            <SectionHeading
              id="publications-identity-heading"
              level="h2"
              eyebrow="Identity"
              title="Academic identity"
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {academicIdentityFields
                .filter((field) => Boolean(academicIds[field.key]))
                .map((field) => {
                  const id = academicIds[field.key] as string;

                  return (
                    <li
                      key={field.key}
                      className="border-line bg-surface/60 border p-4"
                    >
                      <p className="text-muted font-mono text-xs font-semibold tracking-[0.1em] uppercase">
                        {field.label}
                      </p>
                      <a
                        href={field.hrefFor(id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent-strong mt-1 block text-sm break-all underline"
                      >
                        {field.hrefFor(id)}
                      </a>
                    </li>
                  );
                })}
            </ul>
          </Container>
        </Section>
      )}
    </>
  );
}
