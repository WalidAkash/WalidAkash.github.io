import type { Metadata } from 'next';

import { DsiLogoMark } from '@/components/branding/dsi-logo-mark';
import { SectionHeading } from '@/components/home/section-heading';
import { DownloadIcon } from '@/components/icons/download-icon';
import { GitHubIcon } from '@/components/icons/github-icon';
import { LinkedInIcon } from '@/components/icons/linkedin-icon';
import { MailIcon } from '@/components/icons/mail-icon';
import { SpecMarkIcon } from '@/components/icons/spec-mark-icon';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { homeContent } from '@/config/home';
import { siteConfig } from '@/config/site';
import { createMetadata } from '@/lib/seo';
import { withBasePath } from '@/lib/utils';

export const metadata: Metadata = createMetadata({
  title: 'Walid Bin Ataur Rahman Akash',
  description:
    'Portfolio of Walid Akash, a Design Verification Engineer focused on ASIC, FPGA, SystemVerilog, UVM, assertions, and coverage-driven verification.',
  path: '/',
});

export default function Home() {
  const { hero, about, skills, projects, experience, contact } = homeContent;

  return (
    <>
      <Section className="py-16 sm:py-20 lg:py-28">
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div className="border-line bg-surface/50 relative z-10 max-w-3xl border p-6 shadow-[0_24px_80px_-48px_rgb(0_0_0_/40%)] sm:p-8 lg:-translate-x-1">
            <div className="flex gap-3 sm:gap-4">
              <SpecMarkIcon
                className="text-accent-strong mt-1 shrink-0 opacity-85"
                size="md"
              />
              <div className="min-w-0">
                <Badge>{hero.eyebrow}</Badge>
                <h1 className="text-foreground mt-5 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  {hero.title}
                </h1>
                <p className="text-accent-strong mt-4 font-mono text-lg font-semibold tracking-[0.12em] uppercase">
                  {hero.role}
                </p>
                <p className="text-muted mt-6 max-w-2xl text-lg leading-8">
                  {hero.description}
                </p>
                <div className="mt-6 flex items-center gap-5">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-accent focus-visible:outline-accent transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    aria-label="GitHub Profile"
                  >
                    <GitHubIcon size="md" />
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-accent focus-visible:outline-accent transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedInIcon size="md" />
                  </a>
                  <a
                    href={siteConfig.links.email}
                    className="text-muted hover:text-accent focus-visible:outline-accent transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    aria-label="Email"
                  >
                    <MailIcon size="md" />
                  </a>
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {hero.actions.map((action) => (
                    <ButtonLink
                      key={action.href}
                      href={action.href}
                      variant={action.variant}
                    >
                      {action.label}
                    </ButtonLink>
                  ))}
                  <a
                    href={withBasePath('/resume.pdf')}
                    download
                    className="border-line bg-surface text-foreground hover:border-accent hover:text-accent-strong focus-visible:outline-accent inline-flex min-h-11 w-full items-center justify-center gap-2 border px-5 py-3 text-center text-sm font-semibold text-balance transition duration-200 ease-out hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 active:translate-y-0 sm:w-auto"
                  >
                    <DownloadIcon size="sm" />
                    Download CV
                  </a>
                </div>
                <div className="spec-readout border-line bg-background/70 mt-10 grid overflow-hidden border sm:max-w-2xl sm:grid-cols-3">
                  {hero.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="border-line relative border-t p-5 first:border-t-0 sm:border-t-0 sm:border-l sm:first:border-l-0"
                    >
                      <p className="text-accent-strong font-mono text-lg font-semibold tabular-nums">
                        {stat.value}
                      </p>
                      <p className="text-muted mt-2 text-xs font-semibold tracking-wide uppercase">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside
            aria-label="Walid Bin Ataur Rahman Akash profile photo"
            className="animate-fade-in relative z-0 mx-auto aspect-square w-full max-w-sm sm:max-w-md lg:mr-0 lg:-ml-4 lg:max-w-lg"
            style={{ animationDelay: '200ms' }}
          >
            <div
              aria-hidden="true"
              className="border-accent/35 from-accent/15 absolute -inset-3 rounded-full bg-gradient-to-br to-transparent sm:-inset-4"
            />
            <div
              aria-hidden="true"
              className="bg-surface-strong border-line absolute inset-6 rounded-full border sm:inset-8"
            />
            <div className="border-line bg-surface relative h-full overflow-hidden rounded-full border shadow-[0_20px_60px_-28px_rgb(0_0_0_/45%)]">
              {/* Using a plain image here keeps the exported asset path correct on GitHub Pages. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(hero.image.src)}
                alt={hero.image.alt}
                width={1440}
                height={2160}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </aside>
        </Container>
      </Section>

      <Section aria-labelledby="home-about-heading">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="home-about-heading"
            level="h2"
            eyebrow={about.eyebrow}
            title={about.title}
            description={about.description}
          />
          <div className="grid gap-4">
            {about.points.map((point) => (
              <Card key={point} className="p-5">
                <p className="text-muted leading-7">{point}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="home-skills-heading" className="bg-surface/40">
        <Container>
          <SectionHeading
            id="home-skills-heading"
            level="h2"
            eyebrow={skills.eyebrow}
            title={skills.title}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {skills.groups.map((group) => (
              <Card key={group.label} className="p-6">
                <h3 className="text-xl font-semibold">{group.label}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="tag">
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="home-projects-heading">
        <Container>
          <SectionHeading
            id="home-projects-heading"
            level="h2"
            eyebrow={projects.eyebrow}
            title={projects.title}
          />
          <div className="mt-8 grid gap-4">
            {projects.items.map((project) => (
              <Card key={project.title} as="article" className="p-6">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="text-muted mt-4 max-w-4xl leading-7">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="tag">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section
        aria-labelledby="home-experience-heading"
        className="bg-surface/40"
      >
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="home-experience-heading"
            level="h2"
            eyebrow={experience.eyebrow}
            title={experience.title}
          />
          <Card className="p-6">
            <div className="flex flex-wrap items-start gap-4">
              <DsiLogoMark className="h-9 shrink-0 sm:h-10" />
              <div className="min-w-0 flex-1">
                <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">
                  {experience.duration}
                </p>
                <h3 className="mt-3 text-2xl font-semibold">
                  {experience.role}
                </h3>
                <p className="text-muted mt-1">{experience.company}</p>
                <p className="text-muted mt-5 leading-7">
                  {experience.summary}
                </p>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      <Section aria-labelledby="home-contact-heading">
        <Container>
          <Card className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <SectionHeading
              id="home-contact-heading"
              level="h2"
              eyebrow={contact.eyebrow}
              title={contact.title}
              description={contact.description}
            />
            <div className="flex flex-col gap-3 lg:w-52 lg:flex-col">
              <ButtonLink
                href={contact.email}
                startIcon={<MailIcon size="sm" />}
              >
                Email Walid
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact page
              </ButtonLink>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
