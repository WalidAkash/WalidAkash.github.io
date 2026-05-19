import type { SVGAttributes } from 'react';

import { cn } from '@/lib/utils';

const sizeClass = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
} as const;

export type IconSize = keyof typeof sizeClass;

export type IconBaseProps = SVGAttributes<SVGSVGElement> & {
  size?: IconSize;
};

export function iconBaseProps({
  size = 'md',
  className,
  ...props
}: IconBaseProps) {
  return {
    className: cn('shrink-0 text-current', sizeClass[size], className),
    xmlns: 'http://www.w3.org/2000/svg' as const,
    viewBox: '0 0 24 24',
    fill: 'none' as const,
    stroke: 'currentColor' as const,
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    ...props,
  };
}
