import { siteConfig } from '@/config/site';

export type Theme = 'light' | 'dark';

/** Must match layout ThemeScript when storage is empty. */
export const SSR_THEME: Theme = 'light';

const listeners = new Set<() => void>();

export function subscribeTheme(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => {};
  }

  listeners.add(onStoreChange);

  function handleChange() {
    const theme = readStoredTheme();
    applyThemeSilent(theme);
    listeners.forEach((fn) => fn());
  }

  const media = window.matchMedia('(prefers-color-scheme: light)');
  media.addEventListener('change', handleChange);
  window.addEventListener('storage', handleChange);

  return () => {
    listeners.delete(onStoreChange);
    media.removeEventListener('change', handleChange);
    window.removeEventListener('storage', handleChange);
  };
}

/** Like applyTheme but does NOT notify listeners (avoids loops). */
function applyThemeSilent(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(siteConfig.themeStorageKey, theme);
}

export function notifyThemeListeners() {
  listeners.forEach((listener) => listener());
}

export function readStoredTheme(): Theme {
  if (typeof window === 'undefined') {
    return SSR_THEME;
  }

  const storedTheme = window.localStorage.getItem(siteConfig.themeStorageKey);

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark';
}

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(siteConfig.themeStorageKey, theme);
  notifyThemeListeners();
}

export function getServerThemeSnapshot(): Theme {
  return SSR_THEME;
}

export function getThemeSnapshot(): Theme {
  return readStoredTheme();
}
