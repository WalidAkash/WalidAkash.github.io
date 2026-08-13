import type { MDXComponents } from 'mdx/types';
import type { ComponentPropsWithoutRef } from 'react';

import { Callout } from '@/components/content/callout';
import { Figure } from '@/components/content/figure';
import { Signal } from '@/components/content/signal';

// Tables need their own horizontal-scroll container: wide content must
// scroll inside its own element, never the page body.
function Table(props: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  );
}

// Maps standard MDX elements onto themselves; the visual styling comes from
// the ancestor `.prose-doc` class (see `src/app/globals.css` and
// `src/components/content/prose.tsx`) via descendant selectors, so no
// per-element className is needed here. Also exposes the custom components
// available inside MDX bodies without an explicit import.
//
// `h1` is deliberately rendered as an `<h2>`: every MDX body is mounted
// under a page that already owns the page's single `<h1>` via `PageHeader`.
// Live case-study content correctly starts its sections at `##`, but if a
// future MDX file used `#` (a natural authoring habit), passing it straight
// through would emit a second `<h1>` on the page. Remapping here makes that
// mistake harmless instead of relying on every author remembering the rule.
const components: MDXComponents = {
  h1: (props) => <h2 {...props} />,
  h2: (props) => <h2 {...props} />,
  h3: (props) => <h3 {...props} />,
  h4: (props) => <h4 {...props} />,
  p: (props) => <p {...props} />,
  ul: (props) => <ul {...props} />,
  ol: (props) => <ol {...props} />,
  li: (props) => <li {...props} />,
  a: (props) => <a {...props} />,
  blockquote: (props) => <blockquote {...props} />,
  code: (props) => <code {...props} />,
  pre: (props) => <pre {...props} />,
  strong: (props) => <strong {...props} />,
  em: (props) => <em {...props} />,
  hr: (props) => <hr {...props} />,
  table: Table,
  thead: (props) => <thead {...props} />,
  tbody: (props) => <tbody {...props} />,
  tr: (props) => <tr {...props} />,
  th: (props) => <th {...props} />,
  td: (props) => <td {...props} />,
  Figure,
  Callout,
  Signal,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
