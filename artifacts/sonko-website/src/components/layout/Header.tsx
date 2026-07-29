import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import logoSrc from '@assets/sonko_design/uploads/logo-1785258076515.png';
import { trackEvent } from '@/lib/analytics';
import { Phone, Mail, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ContactItem } from '@/components/shared/ContactItem';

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
  const slug = path.replace(/^\//, '');
  if (!slug) return `/${toLocale}`;
  const map = fromLocale === 'nl' ? SLUG_NL_TO_EN : SLUG_EN_TO_NL;
  const translated = map[slug] ?? slug;
  return `/${toLocale}/${translated}`;
}

export function Header() {
  const locale = useLocale();
  const t = useTranslations(locale);
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Scroll listener
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Body scroll lock when drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  // Focus trap + Esc key
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        hamburgerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    // Focus first element in drawer
    setTimeout(() => {
      const first = drawerRef.current?.querySelector<HTMLElement>('a, button');
      first?.focus();
    }, 50);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navItems = [
    { key: 'home', href: `/${locale}`, label: t.home },
    { key: 'products', href: `/${locale}/${locale === 'nl' ? 'producten' : 'products'}`, label: t.products },
    { key: 'services', href: `/${locale}/${locale === 'nl' ? 'diensten' : 'services'}`, label: t.services },
    { key: 'about', href: `/${locale}/${locale === 'nl' ? 'over-sonko' : 'about'}`, label: t.about },
    { key: 'whySonko', href: `/${locale}/${locale === 'nl' ? 'waarom-sonko' : 'why-sonko'}`, label: t.whySonko },
    { key: 'howWeWork', href: `/${locale}/${locale === 'nl' ? 'werkwijze' : 'how-we-work'}`, label: t.howWeWork },
    { key: 'contact', href: `/${locale}/contact`, label: t.contact },
  ];

  const slugAfterLocale = location.substring(3);
  const nlUrl = locale === 'nl' ? location : translatePath(slugAfterLocale, 'en', 'nl');
  const enUrl = locale === 'en' ? location : translatePath(slugAfterLocale, 'nl', 'en');

  const isActive = (href: string) => location === href;

  const handleLanguageSwitch = (targetLocale: string) => {
    if (targetLocale !== locale) {
      trackEvent('language_switch', {
        from_language: locale,
        to_language: targetLocale,
      });
    }
  };

  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Herengracht+449A+1017+BR+Amsterdam+The+Netherlands';
  const waUrl = `https://wa.me/31684132872?text=${encodeURIComponent(t.contactWhatsAppMsg)}`;

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 60,
          background: '#fff',
          boxShadow: scrolled ? '0 1px 0 rgba(17,17,17,.09)' : 'none',
          transition: 'box-shadow .2s ease',
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 32px',
            height: scrolled ? '66px' : '88px',
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
            transition: 'height .25s cubic-bezier(.16,1,.3,1)',
          }}
        >
          {/* Logo */}
          <Link
            href={`/${locale}`}
            style={{ flex: '0 0 auto', display: 'inline-flex' }}
            data-testid="link-logo"
          >
            <img
              src={logoSrc}
              alt="SONKO"
              style={{ height: '46px', width: 'auto', mixBlendMode: 'multiply' }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="s-desktop-nav"
            style={{ display: 'flex', gap: '28px', marginLeft: '8px', flex: '1 1 auto' }}
          >
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                style={{
                  fontWeight: 500,
                  fontSize: '14px',
                  letterSpacing: '-.1px',
                  color: isActive(item.href) ? '#DE131E' : '#202124',
                  padding: '6px 0',
                  borderBottom: isActive(item.href) ? '2px solid #DE131E' : '2px solid transparent',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none',
                  transition: 'color .15s ease, border-color .15s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isActive(item.href)) {
                    (e.currentTarget as HTMLElement).style.color = '#DE131E';
                    (e.currentTarget as HTMLElement).style.borderBottomColor = '#DE131E';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(item.href)) {
                    (e.currentTarget as HTMLElement).style.color = '#202124';
                    (e.currentTarget as HTMLElement).style.borderBottomColor = 'transparent';
                  }
                }}
                data-testid={`link-nav-${item.key}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right cluster */}
          <div
            className="s-desktop-right"
            style={{ display: 'flex', gap: '20px', alignItems: 'center' }}
          >
            {/* Language switcher */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 500 }}>
              <Link
                href={nlUrl}
                onClick={() => handleLanguageSwitch('nl')}
                style={{
                  color: locale === 'nl' ? '#DE131E' : '#898989',
                  textDecoration: 'none',
                  transition: 'color .15s ease',
                }}
                data-testid="link-lang-nl"
              >
                NL
              </Link>
              <span style={{ color: '#E5E5E5' }}>|</span>
              <Link
                href={enUrl}
                onClick={() => handleLanguageSwitch('en')}
                style={{
                  color: locale === 'en' ? '#DE131E' : '#898989',
                  textDecoration: 'none',
                  transition: 'color .15s ease',
                }}
                data-testid="link-lang-en"
              >
                EN
              </Link>
            </div>

            {/* Header CTA */}
            <Link
              href={`/${locale}/contact`}
              data-desktop-cta
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '13px 22px',
                background: '#DE131E',
                color: '#fff',
                borderRadius: '4px',
                fontWeight: 500,
                fontSize: '14px',
                letterSpacing: '.6px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background .15s ease, transform .15s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#B60F18';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#DE131E';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
              data-testid="button-request-quote-header"
            >
              {t.requestQuote}
            </Link>
          </div>

          {/* Hamburger — visible ≤1160px */}
          <button
            ref={hamburgerRef}
            className="s-hamburger"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-label="Open menu"
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              border: '1px solid #E5E5E5',
              borderRadius: '4px',
              background: 'transparent',
              cursor: 'pointer',
              fontSize: '22px',
              color: '#202124',
              flexShrink: 0,
            }}
            data-testid="button-mobile-menu"
          >
            ≡
          </button>
        </div>

        {/* Responsive styles injected via style tag */}
        <style>{`
          @media (max-width: 1160px) {
            .s-desktop-nav { display: none !important; }
            .s-desktop-right { display: none !important; }
            .s-hamburger { display: inline-flex !important; }
          }
          @media (max-width: 1160px) {
            /* header row height override */
          }
          *:focus-visible {
            outline: 2px solid #DE131E;
            outline-offset: 2px;
          }
        `}</style>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            background: '#fff',
            padding: '24px 24px 40px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <Link href={`/${locale}`} style={{ display: 'inline-flex' }} onClick={() => setMobileMenuOpen(false)}>
              <img
                src={logoSrc}
                alt="SONKO"
                style={{ height: '42px', width: 'auto', mixBlendMode: 'multiply' }}
              />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              style={{
                width: '46px',
                height: '46px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid #E5E5E5',
                borderRadius: '4px',
                background: 'transparent',
                cursor: 'pointer',
                fontSize: '22px',
                color: '#202124',
                flexShrink: 0,
              }}
            >
              ×
            </button>
          </div>

          {/* Nav links */}
          <nav style={{ borderTop: '1px solid #E5E5E5', marginTop: '8px' }}>
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'block',
                  padding: '22px 0',
                  borderBottom: '1px solid #E5E5E5',
                  fontWeight: 500,
                  fontSize: '26px',
                  letterSpacing: '-.7px',
                  color: isActive(item.href) ? '#DE131E' : '#202124',
                  textDecoration: 'none',
                  lineHeight: 1.2,
                }}
                data-testid={`link-mobile-nav-${item.key}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Red CTA */}
          <Link
            href={`/${locale}/contact`}
            onClick={() => setMobileMenuOpen(false)}
            style={{
              display: 'block',
              marginTop: '24px',
              padding: '20px 24px',
              background: '#DE131E',
              color: '#fff',
              borderRadius: '4px',
              fontWeight: 500,
              fontSize: '14px',
              letterSpacing: '.6px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              textAlign: 'center',
            }}
            data-testid="button-request-quote-mobile"
          >
            {t.requestQuote}
          </Link>

          {/* Language buttons */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <Link
              href={nlUrl}
              onClick={() => { handleLanguageSwitch('nl'); setMobileMenuOpen(false); }}
              style={{
                flex: '1 1 50%',
                display: 'block',
                padding: '16px',
                border: '1px solid #E5E5E5',
                borderRadius: '4px',
                textAlign: 'center',
                fontWeight: 500,
                fontSize: '14px',
                color: locale === 'nl' ? '#DE131E' : '#202124',
                textDecoration: 'none',
              }}
              data-testid="link-mobile-lang-nl"
            >
              Nederlands
            </Link>
            <Link
              href={enUrl}
              onClick={() => { handleLanguageSwitch('en'); setMobileMenuOpen(false); }}
              style={{
                flex: '1 1 50%',
                display: 'block',
                padding: '16px',
                border: '1px solid #E5E5E5',
                borderRadius: '4px',
                textAlign: 'center',
                fontWeight: 500,
                fontSize: '14px',
                color: locale === 'en' ? '#DE131E' : '#202124',
                textDecoration: 'none',
              }}
              data-testid="link-mobile-lang-en"
            >
              English
            </Link>
          </div>

          {/* Contact block pinned to bottom */}
          <div style={{ marginTop: 'auto', paddingTop: '32px', display: 'flex', flexDirection: 'column', gap: '0' }}>
            <ContactItem
              icon={<Phone size={15} />}
              primary="+31 6 84132872"
              href="tel:+31684132872"
              ariaLabel={t.ariaPhone}
              onClick={() => trackEvent('phone_click', { language: locale })}
              onDark={false}
              compact
            />
            <ContactItem
              icon={<Mail size={15} />}
              primary="info@sonko.nl"
              href="mailto:info@sonko.nl"
              ariaLabel={t.ariaEmail}
              onClick={() => trackEvent('email_click', { language: locale })}
              onDark={false}
              compact
            />
            <ContactItem
              icon={<FaWhatsapp size={15} />}
              primary="+31 6 84132872"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={t.ariaWhatsApp}
              onClick={() => trackEvent('whatsapp_click', { language: locale })}
              onDark={false}
              compact
            />
            <ContactItem
              icon={<MapPin size={15} />}
              primary="Herengracht 449A, Amsterdam"
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={t.ariaMap}
              onClick={() => trackEvent('map_click', { language: locale })}
              onDark={false}
              compact
            />
          </div>
        </div>
      )}
    </>
  );
}
