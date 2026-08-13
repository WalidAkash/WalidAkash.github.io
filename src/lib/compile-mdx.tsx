import { evaluate } from '@mdx-js/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ReactElement } from 'react';
import * as jsxRuntime from 'react/jsx-runtime';

/**
 * Compiles an MDX body string (already stripped of frontmatter by
 * `gray-matter` in `src/lib/content.ts`) into a rendered React element,
 * at request/build time inside a server component.
 *
 * Why this exists: `@next/mdx` (configured in `next.config.ts`) only
 * compiles `.mdx` files that are literal route files under `src/app/**` —
 * it has no story for compiling a content string loaded from disk via `fs`.
 * `src/content/case-studies/*.mdx` and `src/content/writing/*.mdx` need to
 * stay outside `src/app` so their frontmatter can be read for index pages
 * (`getAllCaseStudies`/`getAllPosts`), which rules out the literal-route
 * approach entirely. `@mdx-js/mdx`'s `evaluate()` compiles-and-runs an MDX
 * string directly against a supplied JSX runtime, which is exactly the
 * missing piece — and it was already present in `node_modules` as a
 * transitive dependency of `@mdx-js/loader`, so no new dependency tree was
 * introduced, only a direct one declared in `package.json`.
 */
export async function compileMdx(
  content: string,
  components: MDXComponents,
): Promise<ReactElement> {
  const { default: MDXContent } = await evaluate(content, {
    ...jsxRuntime,
    useMDXComponents: () => components,
  });

  return <MDXContent />;
}
