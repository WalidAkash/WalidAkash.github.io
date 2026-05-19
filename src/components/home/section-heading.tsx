import { SpecMarkIcon } from '@/components/icons/spec-mark-icon';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  level?: 'h2' | 'h3';
  showSpecMark?: boolean;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  level = 'h2',
  showSpecMark = true,
}: SectionHeadingProps) {
  const HeadingTag = level;

  return (
    <div className={cn('max-w-3xl', showSpecMark && 'flex gap-3 sm:gap-4')}>
      {showSpecMark ? (
        <SpecMarkIcon
          className="text-accent-strong mt-1 shrink-0 opacity-80"
          size="md"
        />
      ) : null}
      <div className="min-w-0 flex-1">
        <Badge>{eyebrow}</Badge>
        <HeadingTag
          id={id}
          className="text-foreground mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
        >
          {title}
        </HeadingTag>
        {description ? (
          <p className="text-muted mt-4 max-w-2xl text-base leading-7 sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
