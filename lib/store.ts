'use client';

import { create } from 'zustand';
import type { Theme, Locale } from '@/types';

// ═══════════════════════════════════════════════════════════
// Theme Store
// ═══════════════════════════════════════════════════════════
interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: 'light',
  setTheme: (theme) => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('fs-theme', theme);
    }
    set({ theme });
  },
  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('fs-theme', newTheme);
      }
      return { theme: newTheme };
    });
  },
}));

// ═══════════════════════════════════════════════════════════
// Locale Store
// ═══════════════════════════════════════════════════════════
interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: 'en',
  setLocale: (locale) => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', locale);
      localStorage.setItem('fs-locale', locale);
    }
    set({ locale });
  },
}));

// ═══════════════════════════════════════════════════════════
// Favorites Store (localStorage-backed)
// ═══════════════════════════════════════════════════════════
interface FavoritesState {
  favorites: string[];
  addFavorite: (productId: string) => void;
  removeFavorite: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  loadFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],

  loadFavorites: () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('fs-favorites');
      if (stored) {
        try {
          set({ favorites: JSON.parse(stored) });
        } catch {
          set({ favorites: [] });
        }
      }
    }
  },

  addFavorite: (productId) => {
    set((state) => {
      const next = [...state.favorites, productId];
      if (typeof window !== 'undefined') {
        localStorage.setItem('fs-favorites', JSON.stringify(next));
      }
      return { favorites: next };
    });
  },

  removeFavorite: (productId) => {
    set((state) => {
      const next = state.favorites.filter((id) => id !== productId);
      if (typeof window !== 'undefined') {
        localStorage.setItem('fs-favorites', JSON.stringify(next));
      }
      return { favorites: next };
    });
  },

  toggleFavorite: (productId) => {
    const { favorites } = get();
    if (favorites.includes(productId)) {
      get().removeFavorite(productId);
    } else {
      get().addFavorite(productId);
    }
  },

  isFavorite: (productId) => {
    return get().favorites.includes(productId);
  },
}));

// ═══════════════════════════════════════════════════════════
// Recently Viewed Store (localStorage-backed)
// ═══════════════════════════════════════════════════════════
const MAX_RECENTLY_VIEWED = 20;

interface RecentlyViewedState {
  recentlyViewed: string[];
  addRecentlyViewed: (productId: string) => void;
  loadRecentlyViewed: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>((set) => ({
  recentlyViewed: [],

  loadRecentlyViewed: () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('fs-recently-viewed');
      if (stored) {
        try {
          set({ recentlyViewed: JSON.parse(stored) });
        } catch {
          set({ recentlyViewed: [] });
        }
      }
    }
  },

  addRecentlyViewed: (productId) => {
    set((state) => {
      const filtered = state.recentlyViewed.filter((id) => id !== productId);
      const next = [productId, ...filtered].slice(0, MAX_RECENTLY_VIEWED);
      if (typeof window !== 'undefined') {
        localStorage.setItem('fs-recently-viewed', JSON.stringify(next));
      }
      return { recentlyViewed: next };
    });
  },
}));

// ═══════════════════════════════════════════════════════════
// Mobile Menu Store
// ═══════════════════════════════════════════════════════════
interface MobileMenuState {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export const useMobileMenuStore = create<MobileMenuState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
}));
