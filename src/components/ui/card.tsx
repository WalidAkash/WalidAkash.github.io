import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type CardProps = ComponentPropsWithoutRef<'div'> & {
  as?: 'article' | 'aside' | 'div';
};

export function Card({
  as: Component = 'div',
  className,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        'spec-readout border-line bg-surface/90 relative overflow-hidden border transition duration-300 ease-out',
        'shadow-[0_12px_40px_-24px_rgb(0_0_0_/35%)] hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgb(0_0_0_/40%)] dark:shadow-[0_16px_48px_-20px_rgb(0_0_0_/55%)] dark:hover:shadow-[0_24px_72px_-16px_rgb(0_0_0_/65%)]',
        'before:border-accent before:pointer-events-none before:absolute before:top-0 before:left-0 before:z-0 before:h-3 before:w-3 before:border-t-2 before:border-l-2',
        'after:border-accent after:pointer-events-none after:absolute after:right-0 after:bottom-0 after:z-0 after:h-3 after:w-3 after:border-r-2 after:border-b-2',
        className,
      )}
      {...props}
    />
  );
}
