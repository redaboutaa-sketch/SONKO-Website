import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import logoSrc from '@assets/sonko_design/uploads/logo-1785258076515.png';

// Slug translation map: nl slug → en slug (and reverse)
const SLUG_NL_TO_EN: Record<string, string> = {
  producten: 'products',
  diensten: 'services',
  'over-sonko': 'about',
  'waarom-sonko': 'why-sonko',
  werkwijze: 'how-we-work',
  contact: 'contact',
  privacy: 'privacy',
  cookies: 'cookies',
};
const SLUG_EN_TO_NL: Record<string, string> = Object.fromEntries(
  Object.entries(SLUG_NL_TO_EN).map(([nl, en]) => [en, nl])
);

function translatePath(path: string, fromLocale: 'nl' | 'en', toLocale: 'nl' | 'en'): string {
  // path is everything after the locale prefix, e.g. "/producten" or ""
  const slug = path.replace(/^\//, ''); // strip leading slash
  if (!slug) return `/${toLocale}`;
  const map = fromLocale === 'nl' ? SLUG_NL_TO_EN : SLUG_EN_TO_NL;
  const translated = map[slug] ?? slug; // fall back to same slug if not found
  return `/${toLocale}/${translated}`;
}

export function Header() {
  const locale = useLocale();
  const t = useTranslations(locale);
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { key: 'home', href: `/${locale}`, label: t.home },
    { key: 'products', href: `/${locale}/${locale === 'nl' ? 'producten' : 'products'}`, label: t.products },
    { key: 'services', href: `/${locale}/${locale === 'nl' ? 'diensten' : 'services'}`, label: t.services },
    { key: 'about', href: `/${locale}/${locale === 'nl' ? 'over-sonko' : 'about'}`, label: t.about },
    { key: 'whySonko', href: `/${locale}/${locale === 'nl' ? 'waarom-sonko' : 'why-sonko'}`, label: t.whySonko },
    { key: 'howWeWork', href: `/${locale}/${locale === 'nl' ? 'werkwijze' : 'how-we-work'}`, label: t.howWeWork },
    { key: 'contact', href: `/${locale}/contact`, label: t.contact },
  ];

  // Slug-aware language switcher — translates slugs, not just the prefix
  const slugAfterLocale = location.substring(3); // e.g. "/producten" or ""
  const nlUrl = locale === 'nl' ? location : translatePath(slugAfterLocale, 'en', 'nl');
  const enUrl = locale === 'en' ? location : translatePath(slugAfterLocale, 'nl', 'en');
  
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex-shrink-0" data-testid="link-logo">
            <img src={logoSrc} alt="SONKO" className="h-12 w-auto" />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === item.href ? 'text-primary' : 'text-foreground'
                }`}
                data-testid={`link-nav-${item.key}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          
          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm">
              <Link
                href={nlUrl}
                className={`font-medium transition-colors ${
                  locale === 'nl' ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'
                }`}
                data-testid="link-lang-nl"
              >
                NL
              </Link>
              <span className="text-muted-foreground">|</span>
              <Link
                href={enUrl}
                className={`font-medium transition-colors ${
                  locale === 'en' ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'
                }`}
                data-testid="link-lang-en"
              >
                EN
              </Link>
            </div>
            <Button asChild data-testid="button-request-quote-header">
              <Link href={`/${locale}/contact`}>
                {t.requestQuote}
              </Link>
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white z-40 overflow-y-auto">
          <nav className="container mx-auto px-4 py-8 flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`text-lg font-medium transition-colors ${
                  location === item.href ? 'text-primary' : 'text-foreground'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-nav-${item.key}`}
              >
                {item.label}
              </Link>
            ))}
            
            <div className="border-t border-border pt-6 mt-2">
              <div className="flex items-center gap-4 mb-6">
                <Link
                  href={nlUrl}
                  className={`text-lg font-medium ${
                    locale === 'nl' ? 'text-primary font-bold' : 'text-muted-foreground'
                  }`}
                  data-testid="link-mobile-lang-nl"
                >
                  Nederlands
                </Link>
                <Link
                  href={enUrl}
                  className={`text-lg font-medium ${
                    locale === 'en' ? 'text-primary font-bold' : 'text-muted-foreground'
                  }`}
                  data-testid="link-mobile-lang-en"
                >
                  English
                </Link>
              </div>
              
              <Button asChild className="w-full" data-testid="button-request-quote-mobile">
                <Link href={`/${locale}/contact`} onClick={() => setMobileMenuOpen(false)}>
                  {t.requestQuote}
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
