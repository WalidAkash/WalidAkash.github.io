import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type CalloutProps = {
  kind?: 'note' | 'thesis' | 'warning';
  children: ReactNode;
};

const eyebrow: Record<NonNullable<CalloutProps['kind']>, string> = {
  note: 'Note',
  thesis: 'Thesis',
  warning: 'Warning',
};

export function Callout({ kind = 'note', children }: CalloutProps) {
  return (
    <div
      className={cn(
        'text-foreground my-6 border-l-4 p-5 leading-[1.7]',
        kind === 'note' && 'border-line bg-surface',
        kind === 'warning' && 'border-accent bg-surface',
        kind === 'thesis' &&
          'border-accent bg-accent/10 border-l-[6px] p-6 shadow-[0_12px_40px_-28px_rgb(0_0_0_/45%)]',
      )}
    >
      <p className="text-accent-strong mb-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase">
        {eyebrow[kind]}
      </p>
      {children}
    </div>
  );
}
