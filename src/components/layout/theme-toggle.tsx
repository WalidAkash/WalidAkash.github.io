'use client';

import { useEffect, useSyncExternalStore } from 'react';

import { MoonIcon } from '@/components/icons/moon-icon';
import { SunIcon } from '@/components/icons/sun-icon';
import {
  applyTheme,
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
} from '@/lib/theme-store';
import { cn } from '@/lib/utils';

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const isDark = theme === 'dark';
  const nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={() => applyTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'border-line bg-surface text-foreground hover:border-accent focus-visible:outline-accent inline-flex min-h-10 items-center gap-2 border px-3 text-sm font-semibold transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
      )}
      aria-label={nextLabel}
      suppressHydrationWarning
    >
      {isDark ? (
        <SunIcon size="sm" className="text-accent-strong" />
      ) : (
        <MoonIcon size="sm" className="text-accent-strong" />
      )}
      <span aria-hidden suppressHydrationWarning>
        {isDark ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}
