import type { Metadata } from 'next';

import { DownloadIcon } from '@/components/icons/download-icon';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { cvContent } from '@/config/cv';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'CV',
  description:
    'Download the résumé and academic CV for Walid Bin Ataur Rahman Akash — the résumé for design verification and hardware engineering roles, the academic CV for research and admissions readers.',
  path: '/cv',
});

export default function CvPage() {
  const { resume, academicCv } = cvContent;

  return (
    <>
      <Section>
        <Container size="narrow">
          <PageHeader
            eyebrow="CV"
            title="Résumé & CV"
            description="Two distinct documents for two audiences — the résumé is industry-facing, the academic CV is for research and admissions readers."
          />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container size="narrow" className="grid gap-6">
          <Card className="p-6 sm:p-8">
            <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">
              {resume.label}
            </p>
            <p className="text-muted mt-4 leading-7">{resume.description}</p>
            <p className="text-muted mt-2 font-mono text-xs break-all">
              {resume.fileLabel}
            </p>
            <ButtonLink
              href={resume.href}
              startIcon={<DownloadIcon size="sm" />}
              className="mt-6"
            >
              Download résumé
            </ButtonLink>
          </Card>

          <Card className="p-6 sm:p-8">
            <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">
              {academicCv.label}
            </p>
            <p className="text-muted mt-4 leading-7">
              {academicCv.description}
            </p>
            <p className="text-muted mt-2 font-mono text-xs break-all">
              {academicCv.fileLabel}
            </p>
            <ButtonLink
              href={academicCv.href}
              startIcon={<DownloadIcon size="sm" />}
              className="mt-6"
            >
              Download academic CV
            </ButtonLink>
          </Card>
        </Container>
      </Section>
    </>
  );
}
