import { SpecMarkIcon } from '@/components/icons/spec-mark-icon';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  showSpecMark?: boolean;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  showSpecMark = true,
}: PageHeaderProps) {
  return (
    <header className={cn('max-w-3xl', showSpecMark && 'flex gap-3 sm:gap-4')}>
      {showSpecMark ? (
        <SpecMarkIcon
          className="text-accent-strong mt-1 shrink-0 opacity-80"
          size="md"
        />
      ) : null}
      <div className="min-w-0 flex-1">
        <Badge>{eyebrow}</Badge>
        <h1 className="text-foreground mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="text-muted mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
