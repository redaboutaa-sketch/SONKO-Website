import { translations, type Locale } from '@/i18n/translations';

export function useTranslations(locale: Locale) {
  return translations[locale];
}
