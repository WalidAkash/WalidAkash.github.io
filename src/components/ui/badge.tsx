import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  variant?: 'stamp' | 'tag';
};

export function Badge({
  className,
  variant = 'stamp',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center border text-xs font-semibold uppercase',
        variant === 'stamp' &&
          'border-line bg-surface text-accent border-l-accent border-l-[3px] px-3 py-1 pl-2.5 font-mono tracking-[0.14em]',
        variant === 'tag' &&
          'text-muted border-line bg-background/80 px-2.5 py-1 font-mono tracking-normal normal-case',
        className,
      )}
      {...props}
    >
      {variant === 'tag' ? (
        <>
          <span className="text-accent-strong mr-1.5 select-none" aria-hidden>
            #
          </span>
          {children}
        </>
      ) : (
        children
      )}
    </span>
  );
}
