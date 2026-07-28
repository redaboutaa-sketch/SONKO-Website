import { Link } from 'wouter';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import logoSrc from '@assets/sonko_design/uploads/logo-1785258076515.png';

export function Footer() {
  const locale = useLocale();
  const t = useTranslations(locale);
  
  const navLinks = [
    { href: `/${locale}`, label: t.home },
    { href: `/${locale}/${locale === 'nl' ? 'producten' : 'products'}`, label: t.products },
    { href: `/${locale}/${locale === 'nl' ? 'diensten' : 'services'}`, label: t.services },
    { href: `/${locale}/${locale === 'nl' ? 'over-sonko' : 'about'}`, label: t.about },
    { href: `/${locale}/contact`, label: t.contact },
  ];
  
  const legalLinks = [
    { href: `/${locale}/${locale === 'nl' ? 'privacy' : 'privacy'}`, label: t.footerPrivacy },
    { href: `/${locale}/${locale === 'nl' ? 'cookies' : 'cookies'}`, label: t.footerCookies },
  ];
  
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img src={logoSrc} alt="SONKO" className="h-8 w-auto mb-4 brightness-0 invert" />
            <p className="text-sm text-gray-400 mb-6">{t.footerTagline}</p>
            
            <div className="space-y-2 text-sm text-gray-400">
              <p>Herengracht 449A</p>
              <p>1017 BR Amsterdam</p>
              <p>The Netherlands</p>
            </div>
          </div>
          
          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">{t.footerNavigation}</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">{t.footerLegal}</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">{t.contact}</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="tel:+31684132872"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                  data-testid="link-footer-phone"
                >
                  +31 6 84132872
                </a>
              </li>
              <li>
                <a
                  href="mailto:ben@sonko.nl"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                  data-testid="link-footer-email"
                >
                  ben@sonko.nl
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">{t.footerCopyright}</p>
          
          <div className="flex items-center gap-4 text-sm">
            <Link
              href={`/nl${window.location.pathname.substring(3)}`}
              className={`${locale === 'nl' ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'} transition-colors`}
              data-testid="link-footer-lang-nl"
            >
              Nederlands
            </Link>
            <span className="text-gray-600">|</span>
            <Link
              href={`/en${window.location.pathname.substring(3)}`}
              className={`${locale === 'en' ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'} transition-colors`}
              data-testid="link-footer-lang-en"
            >
              English
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
