'use client';

import { useEffect } from 'react';
import { useThemeStore, useFavoritesStore, useRecentlyViewedStore, useLocaleStore } from '@/lib/store';
import type { Theme, Locale } from '@/types';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { setTheme } = useThemeStore();
  const { loadFavorites } = useFavoritesStore();
  const { loadRecentlyViewed } = useRecentlyViewedStore();
  const { setLocale } = useLocaleStore();

  useEffect(() => {
    // Load theme
    const savedTheme = localStorage.getItem('fs-theme') as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }

    // Load locale
    const savedLocale = localStorage.getItem('fs-locale') as Locale | null;
    if (savedLocale) {
      setLocale(savedLocale);
    }

    // Load persisted data
    loadFavorites();
    loadRecentlyViewed();
  }, [setTheme, setLocale, loadFavorites, loadRecentlyViewed]);

  return <>{children}</>;
}
