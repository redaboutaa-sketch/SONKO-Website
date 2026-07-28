import { useLocation } from 'wouter';
import type { Locale } from '@/i18n/translations';

export function useLocale(): Locale {
  const [location] = useLocation();
  
  if (location.startsWith('/en')) {
    return 'en';
  }
  
  return 'nl';
}
