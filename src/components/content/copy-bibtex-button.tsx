'use client';

import { useState } from 'react';

import { cn } from '@/lib/utils';

type CopyBibtexButtonProps = {
  text: string;
};

/**
 * The one new client component this phase introduces. Copies a BibTeX
 * string via the Clipboard API and toggles a brief "Copied" label — no
 * toast library, just local state.
 */
export function CopyBibtexButton({ text }: CopyBibtexButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — no-op; the
      // BibTeX text is still fully selectable/copyable by hand below.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'border-line bg-surface text-foreground hover:border-accent hover:text-accent-strong focus-visible:outline-accent absolute top-3 right-3 border px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.08em] uppercase transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
      )}
      aria-live="polite"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}
