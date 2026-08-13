import type { ComponentPropsWithoutRef } from 'react';

import { cn, withBasePath } from '@/lib/utils';

type DsiLogoMarkProps = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt'>;

/** Dynamic Solution Innovators Ltd. wordmark, from the employer-supplied vector. */
export function DsiLogoMark({ className, ...props }: DsiLogoMarkProps) {
  return (
    // Using a plain image here keeps the exported asset path correct on
    // GitHub Pages, same as the hero photo in the old page.tsx.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath('/dsi-logo-main.jpg')}
      alt="Dynamic Solution Innovators Ltd."
      className={cn('h-8 w-auto shrink-0', className)}
      {...props}
    />
  );
}
