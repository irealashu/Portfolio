import { useState, useEffect, useCallback } from 'react';

export type ColorScheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';

const getSystemPrefersDark = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-color-scheme: dark)').matches;

const getStoredScheme = (): ColorScheme | null => {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
};

const syncMetaTags = (override: ColorScheme | null, resolvedDark: boolean) => {
  const colorSchemeMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.content = override ?? 'light dark';
  }
  const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.content = resolvedDark ? '#0F131A' : '#F7F9FC';
  }
};

export function useTheme() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const stored = getStoredScheme();
    return stored ? stored === 'dark' : getSystemPrefersDark();
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const syncFromEnvironment = () => {
      const stored = getStoredScheme();
      const dark = stored ? stored === 'dark' : mq.matches;
      setIsDark(dark);
      syncMetaTags(stored, dark);
    };

    syncFromEnvironment();
    mq.addEventListener('change', syncFromEnvironment);
    window.addEventListener('storage', syncFromEnvironment);

    return () => {
      mq.removeEventListener('change', syncFromEnvironment);
      window.removeEventListener('storage', syncFromEnvironment);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prevDark) => {
      const target: ColorScheme = prevDark ? 'light' : 'dark';
      const systemScheme: ColorScheme = getSystemPrefersDark() ? 'dark' : 'light';
      const nextOverride: ColorScheme | null = target === systemScheme ? null : target;

      try {
        if (nextOverride) {
          window.localStorage.setItem(STORAGE_KEY, nextOverride);
        } else {
          window.localStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }

      const resolvedDark = target === 'dark';
      syncMetaTags(nextOverride, resolvedDark);
      return resolvedDark;
    });
  }, []);

  return { isDark, toggleTheme };
}
