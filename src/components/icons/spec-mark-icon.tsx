import type { IconBaseProps } from '@/components/icons/icon-base';
import { iconBaseProps } from '@/components/icons/icon-base';

/** Small bracket pair for section “spec sheet” marks */
export function SpecMarkIcon(props: IconBaseProps) {
  const base = iconBaseProps({ ...props, size: props.size ?? 'sm' });
  return (
    <svg {...base}>
      <path d="M7 5H5v14h2M17 5h2v14h-2" />
    </svg>
  );
}
