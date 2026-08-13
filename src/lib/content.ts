import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';

export type CaseStudyFrontmatter = {
  title: string;
  slug: string;
  summary: string;
  date: string;
  tags: string[];
  failureClass?: string;
  surfaces: ('work' | 'writing')[];
  draft?: boolean;
};

export type PostFrontmatter = {
  title: string;
  slug: string;
  date: string;
  summary: string;
  tags: string[];
  draft?: boolean;
};

const caseStudiesDir = path.join(process.cwd(), 'src/content/case-studies');
const writingDir = path.join(process.cwd(), 'src/content/writing');

function listMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.mdx'))
    .sort();
}

function readMdxFile<T>(
  dir: string,
  file: string,
): { frontmatter: T; content: string } {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8');
  const { data, content } = matter(raw);

  return { frontmatter: data as T, content };
}

function findMdxFileBySlug(dir: string, slug: string): string | null {
  return (
    listMdxFiles(dir).find((file) => file === `${slug}.mdx`) ??
    listMdxFiles(dir).find((file) => {
      const { data } = matter(fs.readFileSync(path.join(dir, file), 'utf8'));
      return data.slug === slug;
    }) ??
    null
  );
}

export function getAllCaseStudies(): CaseStudyFrontmatter[] {
  return listMdxFiles(caseStudiesDir)
    .map((file) => readMdxFile<CaseStudyFrontmatter>(caseStudiesDir, file))
    .map(({ frontmatter }) => frontmatter)
    .filter((frontmatter) => !frontmatter.draft);
}

export function getCaseStudy(
  slug: string,
): { frontmatter: CaseStudyFrontmatter; content: string } | null {
  const file = findMdxFileBySlug(caseStudiesDir, slug);

  if (!file) {
    return null;
  }

  return readMdxFile<CaseStudyFrontmatter>(caseStudiesDir, file);
}

export function getAllPosts(): PostFrontmatter[] {
  return listMdxFiles(writingDir)
    .map((file) => readMdxFile<PostFrontmatter>(writingDir, file))
    .map(({ frontmatter }) => frontmatter)
    .filter((frontmatter) => !frontmatter.draft);
}

export function getPost(
  slug: string,
): { frontmatter: PostFrontmatter; content: string } | null {
  const file = findMdxFileBySlug(writingDir, slug);

  if (!file) {
    return null;
  }

  return readMdxFile<PostFrontmatter>(writingDir, file);
}
