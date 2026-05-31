import { useEffect, useState } from 'react';

import { APP_THEME_STORAGE_KEY } from '../constants/theme';
import type { AppThemeMode } from '../types/theme';

function getInitialThemeMode(): AppThemeMode {
  const storedThemeMode = window.localStorage.getItem(APP_THEME_STORAGE_KEY);

  return storedThemeMode === 'dark' ? 'dark' : 'light';
}

export function useThemeMode() {
  const [themeMode, setThemeMode] = useState<AppThemeMode>(getInitialThemeMode);

  useEffect(() => {
    window.localStorage.setItem(APP_THEME_STORAGE_KEY, themeMode);
  }, [themeMode]);

  function toggleThemeMode(checked: boolean) {
    setThemeMode(checked ? 'dark' : 'light');
  }

  return {
    themeMode,
    toggleThemeMode,
  };
}
