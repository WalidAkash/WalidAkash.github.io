import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type SectionProps = ComponentPropsWithoutRef<'section'>;

export function Section({ className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        'border-line/60 animate-fade-in-up relative border-t py-16 first:border-t-transparent sm:py-20 lg:py-24',
        className,
      )}
      {...props}
    />
  );
}
