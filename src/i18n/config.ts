export const locales = ['sr-Latn', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'sr-Latn';

export const localeNames: Record<Locale, string> = {
  'sr-Latn': 'Srpski',
  en: 'English',
};

export const localeFlags: Record<Locale, string> = {
  'sr-Latn': '🇷🇸',
  en: '🇬🇧',
};
