import type { Metadata } from 'next';

import { SectionHeading } from '@/components/home/section-heading';
import { DsiLogoMark } from '@/components/branding/dsi-logo-mark';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { projectsContent } from '@/config/projects';
import { workContent } from '@/config/work';
import { getAllCaseStudies } from '@/lib/content';
import { createMetadata } from '@/lib/seo';
import { formatIsoDate } from '@/lib/utils';

export const metadata: Metadata = createMetadata({
  title: 'Work',
  description:
    'Design & verification work on a RISC-V vector SoC, AXI4 and PCIe Gen4 subsystem verification, UVM verification IP, and FPGA prototyping and emulation.',
  path: '/work',
});

export default function WorkPage() {
  const { positioning, experience, caseStudiesIntro, skillGroups } =
    workContent;
  // getAllCaseStudies() already excludes draft: true entries, so the two
  // frontmatter-only stubs never appear here.
  const caseStudies = getAllCaseStudies();

  return (
    <>
      <Section>
        <Container>
          <PageHeader
            eyebrow="Work"
            title="Design & Verification Work"
            description={positioning}
          />
        </Container>
      </Section>

      <Section aria-labelledby="work-experience-heading" className="pt-0">
        <Container>
          <SectionHeading
            id="work-experience-heading"
            level="h2"
            eyebrow="Experience"
            title="Current role"
          />
          <Card className="mt-8 p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="flex flex-wrap items-center gap-4">
                  <DsiLogoMark className="h-9 sm:h-10" />
                  <div className="min-w-0">
                    <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">
                      {experience.period}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                      {experience.role}
                    </h3>
                    <p className="text-muted mt-2">{experience.company}</p>
                    <p className="text-muted mt-2 text-sm">
                      {experience.tenure} total tenure
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3">
                {experience.highlights.map((item) => (
                  <div
                    key={item}
                    className="border-line bg-background/60 border p-4"
                  >
                    <p className="text-muted leading-7">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      <Section
        aria-labelledby="work-projects-heading"
        className="bg-surface/40"
      >
        <Container>
          <SectionHeading
            id="work-projects-heading"
            level="h2"
            eyebrow="Projects"
            title="Project experience"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectsContent.map((project) => (
              <Card
                key={project.slug}
                as="article"
                className="flex flex-col p-6"
              >
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-muted mt-3 flex-1 leading-7">
                  {project.summary}
                </p>
                <ButtonLink
                  href={`/work/${project.slug}`}
                  variant="secondary"
                  size="sm"
                  className="mt-6"
                >
                  View project →
                </ButtonLink>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="work-case-studies-heading">
        <Container>
          <SectionHeading
            id="work-case-studies-heading"
            level="h2"
            eyebrow="Case studies"
            title="Debug methodology"
            description={caseStudiesIntro}
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {caseStudies.map((caseStudy) => (
              <Card
                key={caseStudy.slug}
                as="article"
                className="flex flex-col p-6"
              >
                <p className="text-accent font-mono text-xs tracking-[0.14em] uppercase">
                  {formatIsoDate(caseStudy.date)}
                </p>
                <h3 className="text-foreground mt-3 text-xl font-semibold">
                  {caseStudy.title}
                </h3>
                <p className="text-muted mt-3 flex-1 leading-7">
                  {caseStudy.summary}
                </p>
                <ButtonLink
                  href={`/work/case-studies/${caseStudy.slug}`}
                  variant="secondary"
                  size="sm"
                  className="mt-6"
                >
                  Read case study →
                </ButtonLink>
              </Card>
            ))}
          </div>
          <ButtonLink
            href="/work/case-studies"
            variant="secondary"
            size="sm"
            className="mt-8"
          >
            View all case studies →
          </ButtonLink>
        </Container>
      </Section>

      <Section id="skills" aria-labelledby="work-skills-heading">
        <Container>
          <SectionHeading
            id="work-skills-heading"
            level="h2"
            eyebrow="Skill map"
            title="Technical skills"
            description="Mirrors the Technical Skills section of the underlying résumé profile exactly — no tiering, nothing added or cut."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="border-line bg-surface/60 border p-6"
              >
                <h3 className="text-foreground text-sm font-semibold tracking-[0.1em] uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Badge variant="tag">{item}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
