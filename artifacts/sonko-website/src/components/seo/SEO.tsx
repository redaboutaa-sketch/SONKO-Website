import { useEffect } from 'react';
import { useLocation } from 'wouter';
import type { Locale } from '@/i18n/translations';

interface SEOProps {
  title: string;
  description: string;
  locale: Locale;
}

export function SEO({ title, description, locale }: SEOProps) {
  const [location] = useLocation();
  
  useEffect(() => {
    document.title = `${title} | SONKO`;
    
    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);
    
    // Canonical URL
    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    canonical.setAttribute('href', `https://sonko.nl${location}`);
    if (!canonical.parentNode) document.head.appendChild(canonical);
    
    // Alternate hreflang
    const alternatePath = location.replace(/^\/(nl|en)/, locale === 'nl' ? '/en' : '/nl');
    const alternateLocale = locale === 'nl' ? 'en' : 'nl';
    
    let hreflangNL = document.querySelector('link[hreflang="nl"]') as HTMLLinkElement;
    if (!hreflangNL) {
      hreflangNL = document.createElement('link');
      hreflangNL.setAttribute('rel', 'alternate');
      hreflangNL.setAttribute('hreflang', 'nl');
      document.head.appendChild(hreflangNL);
    }
    hreflangNL.href = `https://sonko.nl${locale === 'nl' ? location : alternatePath}`;
    
    let hreflangEN = document.querySelector('link[hreflang="en"]') as HTMLLinkElement;
    if (!hreflangEN) {
      hreflangEN = document.createElement('link');
      hreflangEN.setAttribute('rel', 'alternate');
      hreflangEN.setAttribute('hreflang', 'en');
      document.head.appendChild(hreflangEN);
    }
    hreflangEN.href = `https://sonko.nl${locale === 'en' ? location : alternatePath}`;
    
    // Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta');
    ogTitle.setAttribute('property', 'og:title');
    ogTitle.setAttribute('content', title);
    if (!ogTitle.parentNode) document.head.appendChild(ogTitle);
    
    const ogDesc = document.querySelector('meta[property="og:description"]') || document.createElement('meta');
    ogDesc.setAttribute('property', 'og:description');
    ogDesc.setAttribute('content', description);
    if (!ogDesc.parentNode) document.head.appendChild(ogDesc);
    
    const ogType = document.querySelector('meta[property="og:type"]') || document.createElement('meta');
    ogType.setAttribute('property', 'og:type');
    ogType.setAttribute('content', 'website');
    if (!ogType.parentNode) document.head.appendChild(ogType);
  }, [title, description, location, locale]);
  
  return null;
}
