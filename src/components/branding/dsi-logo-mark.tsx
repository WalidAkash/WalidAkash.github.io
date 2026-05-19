import type { SVGAttributes } from 'react';

import { cn } from '@/lib/utils';

type DsiLogoMarkProps = SVGAttributes<SVGSVGElement>;

/** Monospace framed mark; replace paths with an official employer vector when permitted. */
export function DsiLogoMark({ className, ...props }: DsiLogoMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 40"
      role="img"
      aria-label="Dynamic Solution Innovators Ltd."
      className={cn('text-foreground h-8 w-auto shrink-0', className)}
      {...props}
    >
      <rect
        x="0.5"
        y="0.5"
        width="159"
        height="39"
        fill="none"
        stroke="currentColor"
        strokeOpacity={0.45}
      />
      <text
        x="80"
        y="26"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: 'var(--font-mono, ui-monospace, monospace)',
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.24em',
        }}
      >
        DSI
      </text>
    </svg>
  );
}
