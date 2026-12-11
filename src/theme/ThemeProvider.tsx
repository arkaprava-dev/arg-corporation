import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export type AccentPresetId =
  | 'arctic-blue'
  | 'electric-cyan'
  | 'titanium-silver'
  | 'violet-quantum'
  | 'emerald-signal'
  | 'midnight-blue';

export type TypographyPresetId =
  | 'inter'
  | 'manrope'
  | 'space-grotesk'
  | 'sora'
  | 'ibm-plex';

export interface AccentPreset {
  id: AccentPresetId;
  name: string;
  domain: string;
  lightAccent: string;
  lightSoft: string;
  lightDeep: string;
  darkAccent: string;
  darkSoft: string;
  darkGlow: string;
}

export interface TypographyPreset {
  id: TypographyPresetId;
  name: string;
  subtitle: string;
  displayFamily: string;
  bodyFamily: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: 'arctic-blue',
    name: 'Arctic Blue',
    domain: 'Primary ARG Identity',
    lightAccent: '#428FE8',
    lightSoft: '#A9D8FF',
    lightDeep: '#174C83',
    darkAccent: '#65B9FF',
    darkSoft: '#9BCFFF',
    darkGlow: 'rgba(101, 185, 255, 0.22)'
  },
  {
    id: 'electric-cyan',
    name: 'Electric Cyan',
    domain: 'Computing & AI',
    lightAccent: '#0891B2',
    lightSoft: '#A5F3FC',
    lightDeep: '#155E75',
    darkAccent: '#22D3EE',
    darkSoft: '#A5F3FC',
    darkGlow: 'rgba(34, 211, 238, 0.22)'
  },
  {
    id: 'titanium-silver',
    name: 'Titanium Silver',
    domain: 'Corporate Luxury',
    lightAccent: '#475569',
    lightSoft: '#CBD5E1',
    lightDeep: '#1E293B',
    darkAccent: '#CBD5E1',
    darkSoft: '#F1F5F9',
    darkGlow: 'rgba(203, 213, 225, 0.18)'
  },
  {
    id: 'violet-quantum',
    name: 'Violet Quantum',
    domain: 'Experimental Research',
    lightAccent: '#6D28D9',
    lightSoft: '#DDD6FE',
    lightDeep: '#4C1D95',
    darkAccent: '#A78BFA',
    darkSoft: '#DDD6FE',
    darkGlow: 'rgba(167, 139, 250, 0.22)'
  },
  {
    id: 'emerald-signal',
    name: 'Emerald Signal',
    domain: 'Tech & Sustainability',
    lightAccent: '#059669',
    lightSoft: '#A7F3D0',
    lightDeep: '#065F46',
    darkAccent: '#34D399',
    darkSoft: '#A7F3D0',
    darkGlow: 'rgba(52, 211, 153, 0.22)'
  },
  {
    id: 'midnight-blue',
    name: 'Midnight Blue',
    domain: 'Restrained Institutional',
    lightAccent: '#1D4ED8',
    lightSoft: '#BFDBFE',
    lightDeep: '#1E3A8A',
    darkAccent: '#3B82F6',
    darkSoft: '#93C5FD',
    darkGlow: 'rgba(59, 130, 246, 0.24)'
  }
];

export const TYPOGRAPHY_PRESETS: TypographyPreset[] = [
  {
    id: 'inter',
    name: 'Inter',
    subtitle: 'Clean Modern Technology',
    displayFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    bodyFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  {
    id: 'manrope',
    name: 'Manrope',
    subtitle: 'Refined Contemporary',
    displayFamily: "'Manrope', 'Inter', sans-serif",
    bodyFamily: "'Manrope', 'Inter', sans-serif"
  },
  {
    id: 'space-grotesk',
    name: 'Space Grotesk',
    subtitle: 'Futuristic Editorial',
    displayFamily: "'Space Grotesk', 'Inter', sans-serif",
    bodyFamily: "'Inter', sans-serif"
  },
  {
    id: 'sora',
    name: 'Sora',
    subtitle: 'Geometric Technology',
    displayFamily: "'Sora', 'Inter', sans-serif",
    bodyFamily: "'Sora', 'Inter', sans-serif"
  },
  {
    id: 'ibm-plex',
    name: 'IBM Plex Sans',
    subtitle: 'Engineering & Institutional',
    displayFamily: "'IBM Plex Sans', 'Inter', sans-serif",
    bodyFamily: "'IBM Plex Sans', 'Inter', sans-serif"
  }
];

export interface WebGLThemeConfig {
  isLight: boolean;
  bgHex: string;
  secondaryBgHex: string;
  accentHex: string;
  softAccentHex: string;
  chromeBaseHex: string;
  chromeHighlightHex: string;
  particlePrimaryHex: string;
  particleSecondaryHex: string;
  ambientIntensity: number;
}

interface ThemeContextValue {
  themeMode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  accentId: AccentPresetId;
  fontId: TypographyPresetId;
  accent: AccentPreset;
  typography: TypographyPreset;
  webglTheme: WebGLThemeConfig;
  setThemeMode: (mode: ThemeMode) => void;
  setAccentId: (id: AccentPresetId) => void;
  setFontId: (id: TypographyPresetId) => void;
  resetAppearance: () => void;
}

const STORAGE_KEY = 'arg_appearance_v6';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStoredPreferences(): {
  themeMode: ThemeMode;
  accentId: AccentPresetId;
  fontId: TypographyPresetId;
} {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        themeMode:
          parsed.themeMode === 'light' || parsed.themeMode === 'dark' || parsed.themeMode === 'system'
            ? parsed.themeMode
            : 'dark',
        accentId: ACCENT_PRESETS.some((a) => a.id === parsed.accentId)
          ? parsed.accentId
          : 'arctic-blue',
        fontId: TYPOGRAPHY_PRESETS.some((f) => f.id === parsed.fontId)
          ? parsed.fontId
          : 'inter'
      };
    }
  } catch {
    // Ignore storage read failure
  }
  return { themeMode: 'dark', accentId: 'arctic-blue', fontId: 'inter' };
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => readStoredPreferences(), []);
  const [themeMode, setThemeMode] = useState<ThemeMode>(initial.themeMode);
  const [accentId, setAccentId] = useState<AccentPresetId>(initial.accentId);
  const [fontId, setFontId] = useState<TypographyPresetId>(initial.fontId);
  const [systemDark, setSystemDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: ResolvedTheme =
    themeMode === 'system' ? (systemDark ? 'dark' : 'light') : themeMode;

  const accent = useMemo(
    () => ACCENT_PRESETS.find((a) => a.id === accentId) || ACCENT_PRESETS[0],
    [accentId]
  );

  const typography = useMemo(
    () => TYPOGRAPHY_PRESETS.find((f) => f.id === fontId) || TYPOGRAPHY_PRESETS[0],
    [fontId]
  );

  // Persist user preferences cleanly
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ themeMode, accentId, fontId })
      );
    } catch {
      // Ignore storage quota failure
    }
  }, [themeMode, accentId, fontId]);

  // Apply root CSS variables & data attributes synchronously
  useEffect(() => {
    const root = document.documentElement;
    const isLight = resolvedTheme === 'light';

    root.setAttribute('data-theme', resolvedTheme);
    root.setAttribute('data-accent', accentId);
    root.setAttribute('data-font', fontId);
    root.classList.toggle('dark', !isLight);

    root.style.setProperty('--arg-bg', isLight ? '#F4F9FF' : '#070D17');
    root.style.setProperty('--arg-bg-2', isLight ? '#EAF3FC' : '#0D1725');
    root.style.setProperty('--arg-surface', isLight ? '#FFFFFF' : '#142338');
    root.style.setProperty('--arg-silver', isLight ? '#C7D6E5' : '#293D56');
    root.style.setProperty('--arg-text', isLight ? '#10243B' : '#F2F7FF');
    root.style.setProperty('--arg-text-muted', isLight ? '#526B85' : '#9AADC2');
    root.style.setProperty('--arg-text-subtle', isLight ? '#6B839C' : '#6A8099');
    root.style.setProperty('--arg-accent', isLight ? accent.lightAccent : accent.darkAccent);
    root.style.setProperty('--arg-accent-soft', isLight ? accent.lightSoft : accent.darkSoft);
    root.style.setProperty('--arg-accent-deep', isLight ? accent.lightDeep : accent.darkAccent);
    root.style.setProperty('--arg-accent-glow', accent.darkGlow);
    root.style.setProperty('--arg-font-display', typography.displayFamily);
    root.style.setProperty('--arg-font-body', typography.bodyFamily);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#F4F9FF' : '#070D17');
    }
  }, [resolvedTheme, accentId, fontId, accent, typography]);

  const webglTheme = useMemo<WebGLThemeConfig>(() => {
    const isLight = resolvedTheme === 'light';
    return {
      isLight,
      bgHex: isLight ? '#F4F9FF' : '#070D17',
      secondaryBgHex: isLight ? '#DDEDFD' : '#0D1725',
      accentHex: isLight ? accent.lightAccent : accent.darkAccent,
      softAccentHex: isLight ? accent.lightSoft : accent.darkSoft,
      chromeBaseHex: isLight ? '#D7E5F5' : '#0A1322',
      chromeHighlightHex: isLight ? '#FFFFFF' : '#EBF4FF',
      particlePrimaryHex: isLight ? accent.lightAccent : accent.darkAccent,
      particleSecondaryHex: isLight ? '#8FA8C2' : '#E2EEFF',
      ambientIntensity: isLight ? 0.92 : 0.35
    };
  }, [resolvedTheme, accent]);

  const resetAppearance = () => {
    setThemeMode('dark');
    setAccentId('arctic-blue');
    setFontId('inter');
  };

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        resolvedTheme,
        accentId,
        fontId,
        accent,
        typography,
        webglTheme,
        setThemeMode,
        setAccentId,
        setFontId,
        resetAppearance
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
