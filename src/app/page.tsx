import type { Metadata } from 'next';

import { SpecMarkIcon } from '@/components/icons/spec-mark-icon';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { homeContent } from '@/config/home';
import { createMetadata } from '@/lib/seo';
import { withBasePath } from '@/lib/utils';

export const metadata: Metadata = createMetadata({
  title: 'Walid Bin Ataur Rahman Akash',
  description:
    'Design & Verification Engineer working in RISC-V vector microarchitecture, UVM verification, and FPGA emulation — with a research track toward integration-level hardware security.',
  path: '/',
});

export default function Home() {
  const { identity, fork } = homeContent;

  return (
    <Section className="py-16 sm:py-20 lg:py-28">
      <Container size="narrow">
        <div className="flex flex-col items-center gap-8 sm:gap-10 lg:flex-row-reverse lg:items-start lg:justify-between lg:gap-12">
          <aside
            aria-label={`${identity.fullName} profile photo`}
            className="animate-fade-in relative z-0 h-40 w-40 shrink-0 sm:h-48 sm:w-48 lg:h-56 lg:w-56"
          >
            <div
              aria-hidden="true"
              className="border-accent/35 from-accent/15 absolute -inset-2 rounded-full bg-gradient-to-br to-transparent sm:-inset-3"
            />
            <div
              aria-hidden="true"
              className="bg-surface-strong border-line absolute inset-4 rounded-full border sm:inset-5"
            />
            <div className="border-line bg-surface relative h-full overflow-hidden rounded-full border shadow-[0_20px_60px_-28px_rgb(0_0_0_/45%)]">
              {/* Using a plain image here keeps the exported asset path correct on GitHub Pages. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(identity.image.src)}
                alt={identity.image.alt}
                width={1086}
                height={1448}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="flex gap-3 sm:gap-4">
              <SpecMarkIcon
                className="text-accent-strong mt-1 shrink-0 opacity-85"
                size="md"
              />
              <div className="min-w-0">
                <Badge>Hi, I am Walid</Badge>
                <h1 className="text-foreground mt-5 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  {identity.fullName}
                </h1>
                <p className="text-accent-strong mt-4 font-mono text-base font-semibold tracking-[0.1em] uppercase sm:text-lg">
                  {identity.roleLine}
                </p>
                <p className="text-muted mt-6 max-w-2xl text-lg leading-8">
                  {identity.credential}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Card as="article" className="p-6">
            <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">
              Industry
            </p>
            <h2 className="mt-3 text-xl font-semibold">
              {fork.industry.label}
            </h2>
            <p className="text-muted mt-3 leading-7">
              {fork.industry.description}
            </p>
            <ButtonLink href={fork.industry.href} className="mt-6">
              {fork.industry.label} →
            </ButtonLink>
          </Card>

          <Card as="article" className="p-6">
            <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">
              Academic
            </p>
            <h2 className="mt-3 text-xl font-semibold">
              {fork.research.label}
            </h2>
            <p className="text-muted mt-3 leading-7">
              {fork.research.description}
            </p>
            <ButtonLink
              href={fork.research.href}
              variant="secondary"
              className="mt-6"
            >
              {fork.research.label} →
            </ButtonLink>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
