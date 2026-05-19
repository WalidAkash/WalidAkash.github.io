import type { IconBaseProps } from '@/components/icons/icon-base';
import { iconBaseProps } from '@/components/icons/icon-base';

export function MailIcon(props: IconBaseProps) {
  const base = iconBaseProps(props);
  return (
    <svg {...base}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
