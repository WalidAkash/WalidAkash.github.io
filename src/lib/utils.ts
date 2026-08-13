export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(' ');
}

export function getBasePath(): string {
  return process.env.NEXT_PUBLIC_BASE_PATH || '';
}

export function withBasePath(path: string): string {
  const basePath = getBasePath();

  if (!basePath || path.startsWith('http') || path.startsWith('mailto:')) {
    return path;
  }

  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Formats an ISO `YYYY-MM-DD` frontmatter date as e.g. "July 15, 2026". Pure
 * and build-time only — no client Date usage, so no hydration risk. */
export function formatIsoDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
