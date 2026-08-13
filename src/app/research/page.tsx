import type { Metadata } from 'next';

import { SectionHeading } from '@/components/home/section-heading';
import { Callout } from '@/components/content/callout';
import { Prose } from '@/components/content/prose';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { researchContent } from '@/config/research';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Research',
  description:
    'Research statement, interests, and direction for Walid Bin Ataur Rahman Akash — integration-boundary correctness across RISC-V microarchitecture, ML accelerators, and hardware security, for a PhD admissions and research audience.',
  path: '/research',
});

export default function ResearchPage() {
  const {
    statement,
    bridge,
    interests,
    additionalAreas,
    direction,
    whatIBring,
    technicalFoundation,
  } = researchContent;

  return (
    <>
      <Section>
        <Container size="narrow">
          <PageHeader
            eyebrow="Research"
            title="Research statement"
            description="Where correctness and security guarantees survive — or fail to survive — the transition from RTL intent to silicon."
          />

          <Prose>
            {statement.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Prose>

          <Callout kind="thesis">
            <p>{bridge}</p>
          </Callout>
        </Container>
      </Section>

      <Section aria-labelledby="research-interests-heading" className="pt-0">
        <Container size="narrow">
          <SectionHeading
            id="research-interests-heading"
            level="h2"
            eyebrow="Interests"
            title="Research interests"
            description="Three named areas, each problem-first: the open problem, why current practice is inadequate, what I'd attack, and what industrial experience gives me traction on."
          />

          <div className="mt-8 grid gap-8">
            {interests.map((interest) => (
              <div key={interest.title}>
                <h3 className="text-foreground text-xl font-semibold">
                  {interest.title}
                </h3>
                <div className="mt-3 grid gap-4">
                  {interest.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-muted leading-7">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <details className="border-line bg-surface/40 group mt-10 border p-5">
            <summary className="text-muted hover:text-foreground cursor-pointer font-mono text-xs font-semibold tracking-[0.14em] uppercase select-none">
              Additional areas
            </summary>
            <div className="mt-5 grid gap-6">
              {additionalAreas.map((area) => (
                <div key={area.title}>
                  <h4 className="text-foreground text-sm font-semibold tracking-[0.04em]">
                    {area.title}
                  </h4>
                  <ul className="mt-2 grid gap-1.5 pl-5">
                    {area.items.map((item) => (
                      <li
                        key={item}
                        className="text-muted list-disc text-sm leading-6"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </Container>
      </Section>

      <Section
        aria-labelledby="research-direction-heading"
        className="bg-surface/40"
      >
        <Container size="narrow">
          <SectionHeading
            id="research-direction-heading"
            level="h2"
            eyebrow="Direction"
            title="Research direction"
          />

          <div className="mt-6 grid gap-4">
            {direction.intro.map((paragraph) => (
              <p key={paragraph} className="text-muted leading-7">
                {paragraph}
              </p>
            ))}
          </div>

          <ol className="mt-8 grid gap-5">
            {direction.candidates.map((candidate, index) => (
              <li
                key={candidate.title}
                className="border-line bg-background/60 border p-5"
              >
                <p className="text-accent font-mono text-xs font-semibold tracking-[0.14em] uppercase">
                  Candidate {index + 1}
                </p>
                <h3 className="text-foreground mt-2 text-lg font-semibold">
                  {candidate.title}
                </h3>
                <p className="text-muted mt-2 leading-7">
                  {candidate.description}
                </p>
              </li>
            ))}
          </ol>

          <details className="border-line bg-background/40 group mt-8 border p-5">
            <summary className="text-muted hover:text-foreground cursor-pointer font-mono text-xs font-semibold tracking-[0.14em] uppercase select-none">
              Additional areas
            </summary>
            <ul className="mt-5 grid gap-4">
              {direction.additional.map((candidate) => (
                <li key={candidate.title}>
                  <h4 className="text-foreground text-sm font-semibold">
                    {candidate.title}
                  </h4>
                  <p className="text-muted mt-1 text-sm leading-6">
                    {candidate.description}
                  </p>
                </li>
              ))}
            </ul>
          </details>
        </Container>
      </Section>

      <Section aria-labelledby="research-bring-heading">
        <Container size="narrow">
          <SectionHeading
            id="research-bring-heading"
            level="h2"
            eyebrow="Fit"
            title="What I bring to a research group"
          />
          <p className="text-muted mt-6 leading-7">{whatIBring}</p>
        </Container>
      </Section>

      <Section
        aria-labelledby="research-foundation-heading"
        className="bg-surface/40"
      >
        <Container size="narrow">
          <SectionHeading
            id="research-foundation-heading"
            level="h2"
            eyebrow="Foundation"
            title="Technical foundation"
          />
          <div className="border-line mt-8 overflow-x-auto border">
            <table className="w-full min-w-[36rem] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border-line bg-surface-strong border-b px-4 py-3 text-left font-semibold">
                    Domain
                  </th>
                  <th className="border-line bg-surface-strong border-b px-4 py-3 text-left font-semibold">
                    Detail
                  </th>
                </tr>
              </thead>
              <tbody>
                {technicalFoundation.map((row) => (
                  <tr key={row.domain}>
                    <td className="border-line text-foreground border-b px-4 py-3 align-top font-medium whitespace-nowrap">
                      {row.domain}
                    </td>
                    <td className="border-line text-muted border-b px-4 py-3 align-top leading-6">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>
    </>
  );
}
