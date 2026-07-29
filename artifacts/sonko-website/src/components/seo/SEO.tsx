import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { initGAFromConsent, trackEvent } from '@/lib/analytics';

const SITE_URL = 'https://sonko.nl';
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const LOGO_URL = `${SITE_URL}/sonko-logo.png`;

// Canonical slug map — NL ↔ EN equivalents
const NL_TO_EN: Record<string, string> = {
  '/nl':            '/en',
  '/nl/':           '/en/',
  '/nl/producten':  '/en/products',
  '/nl/diensten':   '/en/services',
  '/nl/over-sonko': '/en/about',
  '/nl/waarom-sonko': '/en/why-sonko',
  '/nl/werkwijze':  '/en/how-we-work',
  '/nl/contact':    '/en/contact',
  '/nl/privacy':    '/en/privacy',
  '/nl/cookies':    '/en/cookies',
};
const EN_TO_NL: Record<string, string> = Object.fromEntries(
  Object.entries(NL_TO_EN).map(([nl, en]) => [en, nl])
);

function getAlternatePath(location: string, locale: 'nl' | 'en'): string {
  if (locale === 'nl') return NL_TO_EN[location] ?? location.replace(/^\/nl/, '/en');
  return EN_TO_NL[location] ?? location.replace(/^\/en/, '/nl');
}

// Normalise home paths to trailing-slash canonical form
function canonicalPath(location: string): string {
  if (location === '/nl' || location === '/en') return location + '/';
  return location;
}

// Breadcrumb label map
const BREADCRUMB_LABELS: Record<string, { nl: string; en: string }> = {
  '/producten':    { nl: 'Producten',    en: 'Products' },
  '/diensten':     { nl: 'Diensten',     en: 'Services' },
  '/over-sonko':   { nl: 'Over SONKO',   en: 'About SONKO' },
  '/waarom-sonko': { nl: 'Waarom SONKO', en: 'Why SONKO' },
  '/werkwijze':    { nl: 'Werkwijze',    en: 'How We Work' },
  '/contact':      { nl: 'Contact',      en: 'Contact' },
  '/privacy':      { nl: 'Privacy',      en: 'Privacy' },
  '/cookies':      { nl: 'Cookies',      en: 'Cookies' },
  '/products':     { nl: 'Producten',    en: 'Products' },
  '/services':     { nl: 'Diensten',     en: 'Services' },
  '/about':        { nl: 'Over SONKO',   en: 'About SONKO' },
  '/why-sonko':    { nl: 'Waarom SONKO', en: 'Why SONKO' },
  '/how-we-work':  { nl: 'Werkwijze',    en: 'How We Work' },
};

function setOrCreate(
  selector: string,
  attrName: string,
  attrValue: string,
  content: string
) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta') as HTMLMetaElement;
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkOrCreate(selector: string, attrs: Record<string, string>) {
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link') as HTMLLinkElement;
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function injectJsonLd(id: string, data: object) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.setAttribute('type', 'application/ld+json');
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data, null, 0);
}

interface SEOProps {
  /** Full page title including brand suffix, e.g. "Producten | SONKO" */
  title: string;
  description: string;
  locale: 'nl' | 'en';
}

export function SEO({ title, description, locale }: SEOProps) {
  const [location] = useLocation();

  // On first mount: load GA if the user already accepted cookies in a prior session
  useEffect(() => {
    initGAFromConsent();
  }, []);

  // Track page views on every route change (consent-gated — no-op if GA not loaded)
  useEffect(() => {
    trackEvent('page_view', {
      page_title: title,
      page_location: `${SITE_URL}${canonicalPath(location)}`,
      page_language: locale,
    });
  }, [location, title, locale]);

  useEffect(() => {
    const canon = canonicalPath(location);
    const alternatePath = canonicalPath(getAlternatePath(location, locale));
    const nlPath   = locale === 'nl' ? canon : alternatePath;
    const enPath   = locale === 'en' ? canon : alternatePath;
    const canonUrl = `${SITE_URL}${canon}`;
    const nlUrl    = `${SITE_URL}${nlPath}`;
    const enUrl    = `${SITE_URL}${enPath}`;
    // x-default points to the NL canonical (primary market)
    const xDefaultUrl = `${SITE_URL}${nlPath}`;

    // ── HTML lang ──────────────────────────────────────────────────────────
    document.documentElement.lang = locale;

    // ── Title ──────────────────────────────────────────────────────────────
    document.title = title;

    // ── Meta description ───────────────────────────────────────────────────
    setOrCreate('meta[name="description"]', 'name', 'description', description);

    // ── robots ─────────────────────────────────────────────────────────────
    setOrCreate('meta[name="robots"]', 'name', 'robots', 'index, follow');

    // ── Canonical ──────────────────────────────────────────────────────────
    setLinkOrCreate('link[rel="canonical"]', { rel: 'canonical', href: canonUrl });

    // ── hreflang ───────────────────────────────────────────────────────────
    setLinkOrCreate('link[hreflang="nl-NL"]',    { rel: 'alternate', hreflang: 'nl-NL',    href: nlUrl });
    setLinkOrCreate('link[hreflang="en"]',        { rel: 'alternate', hreflang: 'en',        href: enUrl });
    setLinkOrCreate('link[hreflang="x-default"]', { rel: 'alternate', hreflang: 'x-default', href: xDefaultUrl });

    // ── Open Graph ─────────────────────────────────────────────────────────
    setOrCreate('meta[property="og:title"]',       'property', 'og:title',       title);
    setOrCreate('meta[property="og:description"]', 'property', 'og:description', description);
    setOrCreate('meta[property="og:type"]',        'property', 'og:type',        'website');
    setOrCreate('meta[property="og:url"]',         'property', 'og:url',         canonUrl);
    setOrCreate('meta[property="og:image"]',       'property', 'og:image',       OG_IMAGE);
    setOrCreate('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
    setOrCreate('meta[property="og:image:height"]','property', 'og:image:height','630');
    setOrCreate('meta[property="og:site_name"]',   'property', 'og:site_name',   'SONKO');
    setOrCreate('meta[property="og:locale"]',      'property', 'og:locale',      locale === 'nl' ? 'nl_NL' : 'en_GB');

    // ── Twitter / X Card ──────────────────────────────────────────────────
    setOrCreate('meta[name="twitter:card"]',        'name', 'twitter:card',        'summary_large_image');
    setOrCreate('meta[name="twitter:title"]',       'name', 'twitter:title',       title);
    setOrCreate('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setOrCreate('meta[name="twitter:image"]',       'name', 'twitter:image',       OG_IMAGE);

    // ── JSON-LD: Organization (every page) ─────────────────────────────────
    injectJsonLd('ld-organization', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'SONKO',
      url: `${SITE_URL}/`,
      logo: LOGO_URL,
      email: 'info@sonko.nl',
      telephone: '+31684132872',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Herengracht 449A',
        postalCode: '1017 BR',
        addressLocality: 'Amsterdam',
        addressCountry: 'NL',
      },
    });

    // ── JSON-LD: WebSite (every page) ──────────────────────────────────────
    injectJsonLd('ld-website', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      url: `${SITE_URL}/`,
      name: 'SONKO',
      alternateName: 'SONKO - Your International Soft Drinks Partner',
      inLanguage: ['nl-NL', 'en'],
    });

    // ── JSON-LD: BreadcrumbList (inner pages only) ─────────────────────────
    const slug = location.replace(/^\/(nl|en)/, '');
    const label = slug && BREADCRUMB_LABELS[slug];
    const breadcrumbEl = document.getElementById('ld-breadcrumb');
    if (label) {
      const pageLabel = locale === 'nl' ? label.nl : label.en;
      const homeLabel = 'Home';
      const homeUrl   = `${SITE_URL}/${locale}/`;
      injectJsonLd('ld-breadcrumb', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: homeLabel, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: pageLabel, item: canonUrl },
        ],
      });
    } else if (breadcrumbEl) {
      breadcrumbEl.remove();
    }
  }, [title, description, location, locale]);

  return null;
}
