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
    'Download the résumé (for recruiters) or the academic CV (for faculty and admissions committees) of Walid Bin Ataur Rahman Akash.',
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
            description="Recruiters and hiring teams: download the résumé. Faculty and admissions committees: download the academic CV."
          />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container size="narrow" className="grid gap-6">
          <Card className="p-6 sm:p-8">
            <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">
              {resume.label}
            </p>
            <p className="text-muted mt-4 font-mono text-xs break-all">
              {resume.fileLabel}
            </p>
            <ButtonLink
              href={resume.href}
              startIcon={<DownloadIcon size="sm" />}
              className="mt-6"
            >
              {resume.action}
            </ButtonLink>
          </Card>

          <Card className="p-6 sm:p-8">
            <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">
              {academicCv.label}
            </p>
            <p className="text-muted mt-4 font-mono text-xs break-all">
              {academicCv.fileLabel}
            </p>
            <ButtonLink
              href={academicCv.href}
              startIcon={<DownloadIcon size="sm" />}
              className="mt-6"
            >
              {academicCv.action}
            </ButtonLink>
          </Card>
        </Container>
      </Section>
    </>
  );
}
