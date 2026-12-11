import { useState, useEffect, useCallback } from 'react';

export type ThemeId =
  | 'cloud-sky'
  | 'sage-clay'
  | 'warm-apricot'
  | 'midnight-cobalt'
  | 'obsidian-pine'
  | 'velvet-dusk';

export type ThemeMode = 'light' | 'dark';

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  mode: ThemeMode;
  bg: string;
  surface: string;
  accent: string;
}

export const THEMES: readonly ThemeDefinition[] = [
  {
    id: 'cloud-sky',
    name: 'Cloud Sky',
    mode: 'light',
    bg: '#EBF1F9',
    surface: '#F8FBFF',
    accent: '#1B539B',
  },
  {
    id: 'sage-clay',
    name: 'Sage Clay',
    mode: 'light',
    bg: '#EAF1EC',
    surface: '#F7FBF8',
    accent: '#1A6345',
  },
  {
    id: 'warm-apricot',
    name: 'Warm Apricot',
    mode: 'light',
    bg: '#F5ECE5',
    surface: '#FFFBF8',
    accent: '#A63E1E',
  },
  {
    id: 'midnight-cobalt',
    name: 'Midnight Cobalt',
    mode: 'dark',
    bg: '#111622',
    surface: '#1D2538',
    accent: '#89B8FF',
  },
  {
    id: 'obsidian-pine',
    name: 'Obsidian Pine',
    mode: 'dark',
    bg: '#101A16',
    surface: '#1B2A24',
    accent: '#72DBAD',
  },
  {
    id: 'velvet-dusk',
    name: 'Velvet Dusk',
    mode: 'dark',
    bg: '#191420',
    surface: '#272032',
    accent: '#F4B084',
  },
] as const;

export const LIGHT_THEMES = THEMES.filter((t) => t.mode === 'light');
export const DARK_THEMES = THEMES.filter((t) => t.mode === 'dark');

const STORAGE_KEY = 'portfolio-theme';
const LEGACY_STORAGE_KEY = 'color-scheme';
const THEME_MAP = new Map<ThemeId, ThemeDefinition>(THEMES.map((t) => [t.id, t]));

const isThemeId = (value: string | null): value is ThemeId =>
  value !== null && THEME_MAP.has(value as ThemeId);

const getSystemPrefersDark = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-color-scheme: dark)').matches;

const getStoredThemeId = (): ThemeId | null => {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    if (isThemeId(val)) return val;
    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy === 'dark') return 'midnight-cobalt';
    if (legacy === 'light') return 'cloud-sky';
    return null;
  } catch {
    return null;
  }
};

const resolveInitialThemeId = (): ThemeId => {
  if (typeof window === 'undefined') return 'cloud-sky';
  const stored = getStoredThemeId();
  if (stored) return stored;
  return getSystemPrefersDark() ? 'midnight-cobalt' : 'cloud-sky';
};

const applyThemeToDocument = (themeId: ThemeId) => {
  const theme = THEME_MAP.get(themeId) ?? THEMES[0];
  document.documentElement.dataset.theme = theme.id;

  const colorSchemeMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.content = theme.mode;
  }

  const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.content = theme.bg;
  }
};

export function useTheme() {
  const [themeId, setThemeId] = useState<ThemeId>(resolveInitialThemeId);

  const activeTheme = THEME_MAP.get(themeId) ?? THEMES[0];

  useEffect(() => {
    applyThemeToDocument(themeId);
  }, [themeId]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemChange = () => {
      if (!getStoredThemeId()) {
        const nextId: ThemeId = mq.matches ? 'midnight-cobalt' : 'cloud-sky';
        setThemeId(nextId);
        applyThemeToDocument(nextId);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isThemeId(event.newValue)) {
        setThemeId(event.newValue);
        applyThemeToDocument(event.newValue);
      }
    };

    mq.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorage);

    return () => {
      mq.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const setTheme = useCallback((nextId: ThemeId) => {
    setThemeId(nextId);
    applyThemeToDocument(nextId);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextId);
      const nextTheme = THEME_MAP.get(nextId);
      if (nextTheme) {
        window.localStorage.setItem(LEGACY_STORAGE_KEY, nextTheme.mode);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  return {
    themeId,
    activeTheme,
    isDark: activeTheme.mode === 'dark',
    setTheme,
  };
}
