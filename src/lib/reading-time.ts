const WORDS_PER_MINUTE = 200;

/**
 * Estimates reading time in whole minutes (minimum 1) from raw MDX body
 * text. Pure and build-time only — not wired into any page yet; Phase 4's
 * `/writing` index will call this with each post's MDX content.
 */
export function estimateReadingMinutes(content: string): number {
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;

  if (wordCount === 0) {
    return 0;
  }

  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}
