import { Link, useLocation } from 'wouter';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { trackEvent } from '@/lib/analytics';
import { Phone, Mail, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ContactItem } from '@/components/shared/ContactItem';

// Slug translation map (same as Header)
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
function translatePath(path: string, from: 'nl' | 'en', to: 'nl' | 'en'): string {
  const slug = path.replace(/^\//, '');
  if (!slug) return `/${to}`;
  const map = from === 'nl' ? SLUG_NL_TO_EN : SLUG_EN_TO_NL;
  return `/${to}/${map[slug] ?? slug}`;
}

const linkStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '14px',
  color: 'rgba(255,255,255,.7)',
  textDecoration: 'none',
  lineHeight: '22.4px',
};

const colLabelStyle: React.CSSProperties = {
  fontSize: '12.8px',
  fontWeight: 550,
  letterSpacing: '1.4px',
  color: 'rgba(255,255,255,.7)',
  textTransform: 'uppercase',
  marginBottom: '20px',
};

export function Footer() {
  const locale = useLocale();
  const t = useTranslations(locale);
  const [location] = useLocation();
  const slugAfterLocale = location.substring(3);
  const nlUrl = locale === 'nl' ? location : translatePath(slugAfterLocale, 'en', 'nl');
  const enUrl = locale === 'en' ? location : translatePath(slugAfterLocale, 'nl', 'en');

  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Herengracht+449A+1017+BR+Amsterdam+The+Netherlands';
  const waUrl = `https://wa.me/31684132872?text=${encodeURIComponent(t.contactWhatsAppMsg)}`;

  const navLinks = [
    { href: `/${locale}`, label: t.home },
    { href: `/${locale}/${locale === 'nl' ? 'producten' : 'products'}`, label: t.products },
    { href: `/${locale}/${locale === 'nl' ? 'diensten' : 'services'}`, label: t.services },
    { href: `/${locale}/${locale === 'nl' ? 'over-sonko' : 'about'}`, label: t.about },
    { href: `/${locale}/${locale === 'nl' ? 'waarom-sonko' : 'why-sonko'}`, label: t.whySonko },
    { href: `/${locale}/${locale === 'nl' ? 'werkwijze' : 'how-we-work'}`, label: t.howWeWork },
    { href: `/${locale}/contact`, label: t.contact },
  ];

  const legalLinks = [
    { href: `/${locale}/privacy`, label: t.footerPrivacy },
    { href: `/${locale}/cookies`, label: t.footerCookies },
  ];

  return (
    <footer style={{ background: '#111111', color: '#fff', padding: '80px 32px 40px' }}>
      <style>{`
        .s-footer-grid {
          display: grid;
          grid-template-columns: minmax(0,1.4fr) repeat(3,minmax(0,1fr));
          gap: 48px;
          max-width: 1400px;
          margin: 0 auto;
        }
        .s-footer-link:hover { color: #fff !important; }
        @media (max-width: 720px) {
          .s-footer-grid {
            grid-template-columns: 1fr;
            padding: 0;
          }
          footer {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
        }
      `}</style>

      <div className="s-footer-grid">
        {/* Column 1: Wordmark + contact */}
        <div>
          <div
            style={{
              display: 'inline-block',
              border: '3px solid #DE131E',
              borderRadius: '50%',
              padding: '12px 34px',
              fontWeight: 600,
              fontSize: '26px',
              letterSpacing: '.5px',
              color: '#DE131E',
              marginBottom: '20px',
            }}
          >
            SONKO
          </div>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,.7)', maxWidth: '34ch', marginBottom: '24px', lineHeight: 1.6 }}>
            {t.footerTagline}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <ContactItem
              icon={<Phone size={15} />}
              primary="+31 6 84132872"
              href="tel:+31684132872"
              ariaLabel={t.ariaPhone}
              onClick={() => trackEvent('phone_click', { language: locale })}
              compact
              testId="link-footer-phone"
            />
            <ContactItem
              icon={<Mail size={15} />}
              primary="info@sonko.nl"
              href="mailto:info@sonko.nl"
              ariaLabel={t.ariaEmail}
              onClick={() => trackEvent('email_click', { language: locale })}
              compact
              testId="link-footer-email"
            />
            <ContactItem
              icon={<MapPin size={15} />}
              primary={<>Herengracht 449A<br />1017 BR Amsterdam<br />The Netherlands</>}
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={t.ariaMap}
              onClick={() => trackEvent('map_click', { language: locale })}
              compact
            />
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <p style={colLabelStyle}>{t.footerNavigation}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="s-footer-link"
                style={linkStyle}
                data-testid={`link-footer-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3: Legal */}
        <div>
          <p style={colLabelStyle}>{t.footerLegal}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="s-footer-link"
                style={linkStyle}
                data-testid={`link-footer-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 4: Contact */}
        <div>
          <p style={colLabelStyle}>{t.contact}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <ContactItem
              icon={<Phone size={15} />}
              primary="+31 6 84132872"
              secondary={t.contactCallLabel}
              href="tel:+31684132872"
              ariaLabel={t.ariaPhone}
              onClick={() => trackEvent('phone_click', { language: locale })}
            />
            <ContactItem
              icon={<Mail size={15} />}
              primary="info@sonko.nl"
              secondary={t.contactEmailLabel}
              href="mailto:info@sonko.nl"
              ariaLabel={t.ariaEmail}
              onClick={() => trackEvent('email_click', { language: locale })}
            />
            <ContactItem
              icon={<MapPin size={15} />}
              primary="Herengracht 449A, Amsterdam"
              secondary={t.contactMapLabel}
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={t.ariaMap}
              onClick={() => trackEvent('map_click', { language: locale })}
            />
            <ContactItem
              icon={<FaWhatsapp size={15} />}
              primary="+31 6 84132872"
              secondary={t.contactWhatsAppLabel}
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={t.ariaWhatsApp}
              onClick={() => trackEvent('whatsapp_click', { language: locale })}
            />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: '1400px',
          margin: '40px auto 0',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,.14)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '14px',
          color: 'rgba(255,255,255,.7)',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <span>{t.footerCopyright}</span>

        {/* Language switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Link
            href={nlUrl}
            onClick={() => locale !== 'nl' && trackEvent('language_switch', { from_language: locale, to_language: 'nl' })}
            style={{
              color: locale === 'nl' ? '#fff' : 'rgba(255,255,255,.7)',
              textDecoration: 'none',
              fontWeight: locale === 'nl' ? 500 : 400,
            }}
            data-testid="link-footer-lang-nl"
          >
            NL
          </Link>
          <span style={{ color: 'rgba(255,255,255,.3)' }}>|</span>
          <Link
            href={enUrl}
            onClick={() => locale !== 'en' && trackEvent('language_switch', { from_language: locale, to_language: 'en' })}
            style={{
              color: locale === 'en' ? '#fff' : 'rgba(255,255,255,.7)',
              textDecoration: 'none',
              fontWeight: locale === 'en' ? 500 : 400,
            }}
            data-testid="link-footer-lang-en"
          >
            EN
          </Link>
        </div>
      </div>
    </footer>
  );
}
