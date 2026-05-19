import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { cn } from '@/lib/utils';

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'sm';
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

export function ButtonLink({
  className,
  size = 'default',
  variant = 'primary',
  startIcon,
  endIcon,
  href,
  children,
  ...props
}: ButtonLinkProps) {
  const hrefString = typeof href === 'string' ? href : '';
  const isExternal = /^https?:\/\//i.test(hrefString);

  return (
    <Link
      href={href}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      target={isExternal ? '_blank' : undefined}
      className={cn(
        'focus-visible:outline-accent inline-flex w-full items-center justify-center gap-2 border text-center text-sm font-semibold text-balance transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto',
        'hover:-translate-y-px active:translate-y-0',
        size === 'default' && 'min-h-11 px-5 py-3',
        size === 'sm' && 'min-h-10 px-4 py-2',
        variant === 'primary' &&
          'border-accent bg-accent text-background hover:border-accent-strong hover:bg-accent-strong',
        variant === 'secondary' &&
          'border-line bg-surface text-foreground hover:border-accent hover:text-accent-strong',
        className,
      )}
      {...props}
    >
      {startIcon}
      {children}
      {endIcon}
    </Link>
  );
}
