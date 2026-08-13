import type { ReactNode } from 'react';

type SignalProps = {
  children: ReactNode;
};

/**
 * Minimal inline wrapper for referencing a signal/waveform name inside MDX
 * prose (e.g. `<Signal>m_axi_awvalid</Signal>`). Intentionally a stub —
 * later phases may add richer signal-aware behavior (linking to a Figure,
 * highlighting on hover, etc.) once case-study content defines the need.
 */
export function Signal({ children }: SignalProps) {
  return (
    <span className="text-accent-strong border-line bg-surface rounded-sm border px-1 py-0.5 font-mono text-[0.9em]">
      {children}
    </span>
  );
}
