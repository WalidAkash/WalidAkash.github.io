import { Badge } from '@/components/ui/badge';
import { withBasePath } from '@/lib/utils';

type FigureAnnotation = {
  label: string;
  note: string;
};

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
  annotations?: FigureAnnotation[];
  kind: 'waveform' | 'ila' | 'diagram' | 'block';
};

const kindLabel: Record<FigureProps['kind'], string> = {
  waveform: 'Waveform',
  ila: 'ILA capture',
  diagram: 'Diagram',
  block: 'Block diagram',
};

export function Figure({ src, alt, caption, annotations, kind }: FigureProps) {
  return (
    <figure data-kind={kind} className="my-8">
      <Badge variant="tag" className="mb-2">
        {kindLabel[kind]}
      </Badge>
      <div className="border-line bg-surface overflow-x-auto border">
        {/* Raw img keeps the exported asset path correct on GitHub Pages (images.unoptimized under output: 'export'). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBasePath(src)} alt={alt} className="block max-w-none" />
      </div>
      {caption ? (
        <figcaption className="text-muted mt-2 text-sm">{caption}</figcaption>
      ) : null}
      {annotations && annotations.length > 0 ? (
        <dl className="border-line mt-3 grid gap-x-6 gap-y-2 border-l pl-4 sm:grid-cols-2">
          {annotations.map((annotation) => (
            <div key={annotation.label}>
              <dt className="text-accent font-mono text-xs font-semibold tracking-[0.08em] uppercase">
                {annotation.label}
              </dt>
              <dd className="text-muted text-sm">{annotation.note}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </figure>
  );
}
