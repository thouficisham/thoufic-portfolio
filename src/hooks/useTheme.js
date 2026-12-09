import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';
const THEME_MODES = ['system', 'light', 'dark'];
const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';

function readStoredMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return THEME_MODES.includes(saved) ? saved : 'system';
  } catch {
    return 'system';
  }
}

function getSystemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'dark';
  }
  return window.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light';
}

function resolveMode(mode, systemTheme) {
  if (mode === 'dark' || mode === 'light') {
    return mode;
  }
  return systemTheme;
}

/**
 * Manages the portfolio theme mode (`system` -> `light` -> `dark`), persists
 * it to localStorage, syncs `data-theme` on `<html>`, and responds to OS theme changes.
 */
export function useTheme() {
  const [mode, setModeState] = useState(readStoredMode);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  const resolvedTheme = resolveMode(mode, systemTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, [mode]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia(DARK_MEDIA_QUERY);
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const setMode = useCallback((nextMode) => {
    setModeState(THEME_MODES.includes(nextMode) ? nextMode : 'system');
  }, []);

  const cycleMode = useCallback(() => {
    setModeState((current) => {
      const idx = THEME_MODES.indexOf(current);
      return THEME_MODES[(idx + 1) % THEME_MODES.length];
    });
  }, []);

  return { mode, setMode, cycleMode, resolvedTheme };
}
