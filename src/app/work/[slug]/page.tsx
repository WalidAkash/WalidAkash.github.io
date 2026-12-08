import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Badge } from '@/components/ui/badge';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { projectsContent, type ProjectDetail } from '@/config/projects';
import { createMetadata } from '@/lib/seo';

type ProjectPageParams = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectsContent.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageParams): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsContent.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  return createMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

function findProject(slug: string): ProjectDetail | undefined {
  return projectsContent.find((item) => item.slug === slug);
}

function ResponsibilitiesList({
  responsibilities,
}: {
  responsibilities: ProjectDetail['responsibilities'];
}) {
  return (
    <div className="mt-12 first:mt-0">
      <h2 className="text-foreground border-line border-t pt-8 text-2xl font-semibold sm:text-3xl">
        Key Responsibilities
      </h2>
      <ul className="mt-5 grid gap-3">
        {responsibilities.map((item) => (
          <li key={item} className="border-line bg-background/60 border p-4">
            <p className="text-muted leading-7">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageParams) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Section>
        <Container size="narrow">
          <PageHeader
            eyebrow="Project"
            title={project.title}
            description={project.summary}
          />
          {project.client ? (
            <div className="mt-6">
              <Badge variant="tag">{project.client}</Badge>
            </div>
          ) : null}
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
          <ResponsibilitiesList responsibilities={project.responsibilities} />
        </Container>
      </Section>
    </>
  );
}
