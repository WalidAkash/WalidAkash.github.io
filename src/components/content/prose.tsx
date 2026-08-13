import type { ReactNode } from 'react';

type ProseProps = {
  children: ReactNode;
};

/**
 * Thin wrapper so pages rendering MDX bodies don't need to remember the
 * `.prose-doc` class name (see `src/app/globals.css`).
 */
export function Prose({ children }: ProseProps) {
  return <div className="prose-doc">{children}</div>;
}
