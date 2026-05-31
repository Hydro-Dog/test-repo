import type { ReactNode } from 'react';

import type { AppThemeMode } from './theme';

export type AppNavigationItem = {
  icon: ReactNode;
  key: string;
  label: string;
};

export type AppLayoutProps = {
  children: ReactNode;
  sidebar: ReactNode;
};

export type AppSidebarNavigationProps = {
  appTitle: string;
  items: AppNavigationItem[];
  onSelect: (key: string) => void;
  onToggleTheme: (checked: boolean) => void;
  selectedKey: string;
  themeMode: AppThemeMode;
};
