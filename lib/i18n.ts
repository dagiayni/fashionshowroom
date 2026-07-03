'use client';

import { useLocaleStore } from '@/lib/store';
import type { Locale } from '@/types';

// Import locale files
import en from '@/locales/en/common.json';
import am from '@/locales/am/common.json';
import om from '@/locales/om/common.json';

const translations: Record<Locale, typeof en> = { en, am, om };

/**
 * Get a nested translation value by dot-notation key.
 * e.g., t('nav.home') → "Home"
 */
function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split('.');
  let current: unknown = obj;

  for (const key of keys) {
    if (current && typeof current === 'object' && key in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path; // fallback to key
    }
  }

  return typeof current === 'string' ? current : path;
}

/**
 * React hook for translations.
 * Returns a function `t` that looks up a translation key.
 * 
 * Usage:
 *   const t = useTranslation();
 *   t('nav.home') → "Home"
 */
export function useTranslation() {
  const locale = useLocaleStore((state) => state.locale);
  const dict = translations[locale] || translations.en;

  return function t(key: string): string {
    return getNestedValue(dict as unknown as Record<string, unknown>, key);
  };
}

/**
 * Get translation without React hook (for server components or utilities).
 */
export function getTranslation(locale: Locale = 'en') {
  const dict = translations[locale] || translations.en;

  return function t(key: string): string {
    return getNestedValue(dict as unknown as Record<string, unknown>, key);
  };
}

/**
 * Available locale options for language switchers.
 */
export const localeOptions: { value: Locale; label: string; nativeLabel: string }[] = [
  { value: 'en', label: 'English', nativeLabel: 'English' },
  { value: 'am', label: 'Amharic', nativeLabel: 'አማርኛ' },
  { value: 'om', label: 'Afaan Oromo', nativeLabel: 'Afaan Oromo' },
];
