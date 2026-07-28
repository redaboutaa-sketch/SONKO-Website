import { Link } from 'wouter';
import type { Locale } from '@/i18n/translations';
import heroImg from '@assets/sonko_images/hero.jpg';

interface HeroProps {
  locale: Locale;
  t: Record<string, string>;
}

export function Hero({ locale, t }: HeroProps) {
  const contactPath = `/${locale}/contact`;
  const aboutPath = locale === 'nl' ? '/nl/over-sonko' : '/en/about';

  return (
    <section style={{ position: 'relative', overflow: 'hidden', borderBottom: '1px solid #E5E5E5' }}>
      <div className="home-hero-container">
        <div className="home-hero-grid">
          {/* Left column */}
          <div style={{ padding: '88px 0' }}>
            {/* Eyebrow row: rule + text */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
              <div style={{ width: '44px', height: '2px', background: '#DE131E' }} />
              <span style={{
                fontSize: '15px',
                fontWeight: 500,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#DE131E',
              }}>
                {t.heroEyebrow}
              </span>
            </div>

            <h1 style={{
              fontWeight: 600,
              fontSize: 'clamp(40px,5.1vw,78px)',
              lineHeight: 1.03,
              letterSpacing: '-1.6px',
              maxWidth: '15ch',
              color: '#111111',
              marginBottom: '28px',
            }}>
              {t.heroHeading}
            </h1>

            <p style={{
              fontSize: 'clamp(17px,1.35vw,20px)',
              lineHeight: 1.65,
              maxWidth: '52ch',
              color: '#202124',
              marginBottom: '40px',
            }}>
              {t.heroSubtext}
            </p>

            {/* Button row */}
            <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '44px', flexWrap: 'wrap' }}>
              <Link
                href={contactPath}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '19px 32px',
                  background: '#DE131E',
                  color: '#fff',
                  borderRadius: '4px',
                  fontWeight: 500,
                  fontSize: '15px',
                  letterSpacing: '.8px',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'background .15s ease, transform .15s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = '#B60F18';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = '#DE131E';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                {t.requestQuote} →
              </Link>
              <Link
                href={aboutPath}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '19px 32px',
                  border: '1px solid #E5E5E5',
                  background: '#fff',
                  color: '#111111',
                  borderRadius: '4px',
                  fontWeight: 500,
                  fontSize: '15px',
                  letterSpacing: '.8px',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'border-color .15s ease',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#111111'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#E5E5E5'; }}
              >
                {t.discoverSonko}
              </Link>
            </div>

            {/* Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {[t.heroTag1, t.heroTag2, t.heroTag3, t.heroTag4].map((tag, i) => (
                <span key={i} style={{
                  border: '1px solid #E5E5E5',
                  borderRadius: '4px',
                  padding: '8px 14px',
                  fontSize: '12.8px',
                  fontWeight: 550,
                  letterSpacing: '1.1px',
                  textTransform: 'uppercase',
                  color: '#202124',
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="home-hero-right" style={{ padding: '56px 0', position: 'relative' }}>
            {/* Image box */}
            <div style={{
              width: '100%',
              aspectRatio: '4/5',
              maxHeight: '660px',
              borderRadius: '8px',
              overflow: 'hidden',
              background: '#F5F5F5',
            }}>
              <img
                src={heroImg}
                alt="Beverage distribution warehouse"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Floating card */}
            <div className="home-hero-float-card" style={{
              position: 'absolute',
              left: '-40px',
              bottom: '104px',
              maxWidth: '250px',
              background: '#fff',
              border: '1px solid #E5E5E5',
              borderRadius: '8px',
              padding: '20px 24px',
              boxShadow: '0 12px 32px rgba(17,17,17,.08)',
            }}>
              <div style={{
                fontSize: '12.8px',
                fontWeight: 550,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                color: '#DE131E',
                marginBottom: '8px',
              }}>
                {t.heroCardLabel}
              </div>
              <div style={{ fontWeight: 500, fontSize: '17px', lineHeight: 1.35, color: '#111111' }}>
                {t.heroCardText}
              </div>
            </div>

            {/* Animated route line */}
            <svg
              viewBox="0 0 600 300"
              preserveAspectRatio="none"
              width="100%"
              height="120"
              style={{ position: 'absolute', inset: 'auto 0 8px 0', pointerEvents: 'none' }}
            >
              <path
                d="M-20 240 C 140 240, 180 90, 320 90 S 520 200, 640 120"
                fill="none"
                stroke="#DE131E"
                strokeWidth="2"
                strokeDasharray="10 14"
                style={{ animation: 's-dash 26s linear infinite' }}
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
