import type { MetadataRoute } from 'next';

import { projectsContent } from '@/config/projects';
import { getAllCaseStudies, getAllPosts } from '@/lib/content';
import { absoluteUrl } from '@/lib/seo';

type ChangeFrequency = MetadataRoute.Sitemap[number]['changeFrequency'];

type RouteEntry = {
  path: string;
  changeFrequency: ChangeFrequency;
  priority: number;
};

/**
 * The current IA's real, indexable routes. Deliberately excludes `/about`,
 * `/skills`, `/projects`, `/experience` — those are `noindex` redirect
 * stubs (`src/components/seo/redirect-stub.tsx`) folded into `/work`, and
 * belong out of the sitemap for the same reason their own metadata sets
 * `robots: { index: false }`. MDX-derived slugs (case studies, writing
 * posts) are enumerated from `src/lib/content.ts` rather than hardcoded, so
 * a new published `.mdx` file picks up a sitemap entry automatically;
 * `getAllCaseStudies()`/`getAllPosts()` already exclude `draft: true`
 * entries, so unpublished stubs never appear here either.
 */
function buildRoutes(): RouteEntry[] {
  const projectRoutes: RouteEntry[] = projectsContent.map((project) => ({
    path: `/work/${project.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const caseStudyRoutes: RouteEntry[] = getAllCaseStudies().map(
    (caseStudy) => ({
      path: `/work/case-studies/${caseStudy.slug}`,
      changeFrequency: 'yearly',
      priority: 0.6,
    }),
  );

  const writingRoutes: RouteEntry[] = getAllPosts().map((post) => ({
    path: `/writing/${post.slug}`,
    changeFrequency: 'yearly',
    priority: 0.6,
  }));

  return [
    { path: '/', changeFrequency: 'monthly', priority: 1 },
    { path: '/work', changeFrequency: 'monthly', priority: 0.9 },
    ...projectRoutes,
    { path: '/work/case-studies', changeFrequency: 'monthly', priority: 0.6 },
    ...caseStudyRoutes,
    { path: '/research', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/publications', changeFrequency: 'yearly', priority: 0.6 },
    { path: '/writing', changeFrequency: 'monthly', priority: 0.6 },
    ...writingRoutes,
    { path: '/cv', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.5 },
  ];
}

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return buildRoutes().map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
