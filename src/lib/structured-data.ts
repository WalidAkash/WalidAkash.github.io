import { siteConfig } from '@/config/site';
import { absoluteUrl } from '@/lib/seo';

/**
 * `Person` JSON-LD, wired into the root layout so a name search on either
 * audience resolves to a single, disambiguated identity.
 */
export function buildPersonSchema(): object {
  // TODO(walid): TODO-05/06 — ORCID and Google Scholar (optional: DBLP,
  // Semantic Scholar) are read from siteConfig.academicIds once populated.
  // Only present IDs are emitted below; never an empty-string sameAs entry.
  const { orcid, googleScholar, dblp, semanticScholar } =
    siteConfig.academicIds;

  const sameAs = [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    orcid ? `https://orcid.org/${orcid}` : undefined,
    googleScholar,
    dblp,
    semanticScholar,
  ].filter((value): value is string => Boolean(value));

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.person.fullName,
    alternateName: siteConfig.person.shortName,
    jobTitle: 'Design & Verification Engineer',
    url: siteConfig.url,
    worksFor: {
      '@type': 'Organization',
      name: 'Dynamic Solution Innovators Ltd.',
    },
    alumniOf: {
      '@type': 'Organization',
      name: 'Military Institute of Science and Technology (MIST)',
    },
    knowsAbout: [
      'RISC-V vector microarchitecture',
      'SystemVerilog',
      'UVM',
      'ASIC and FPGA functional verification',
      'FPGA prototyping and emulation',
      'Hardware security',
    ],
    sameAs,
  };
}

type ScholarlyArticleInput = {
  title: string;
  abstract?: string;
  authors: string[];
  venue?: string;
  year?: number;
  doi?: string;
  url?: string;
};

/**
 * `ScholarlyArticle` JSON-LD for `/publications`. Typed and ready to call;
 * not wired into any route yet since `/publications` doesn't exist (Phase
 * 3/4). Fields left undefined by the caller are simply omitted.
 */
export function buildScholarlyArticleSchema(
  article: ScholarlyArticleInput,
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: article.title,
    ...(article.abstract ? { abstract: article.abstract } : {}),
    author: article.authors.map((name) => ({ '@type': 'Person', name })),
    ...(article.venue
      ? { isPartOf: { '@type': 'PublicationVolume', name: article.venue } }
      : {}),
    ...(article.year ? { datePublished: String(article.year) } : {}),
    ...(article.doi ? { sameAs: `https://doi.org/${article.doi}` } : {}),
    ...(article.url ? { url: article.url } : {}),
  };
}

type ArticleInput = {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  tags?: string[];
};

/**
 * `Article` JSON-LD for `/writing/[slug]` and case-study detail pages.
 * Typed and ready to call; not wired into any route yet since those routes
 * don't exist (Phase 3/4).
 */
export function buildArticleSchema(article: ArticleInput): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: {
      '@type': 'Person',
      name: siteConfig.person.fullName,
    },
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    ...(article.tags && article.tags.length > 0
      ? { keywords: article.tags.join(', ') }
      : {}),
    url: absoluteUrl(article.slug),
  };
}
