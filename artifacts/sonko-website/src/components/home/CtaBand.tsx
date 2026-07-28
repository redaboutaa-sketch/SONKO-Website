import { useState } from 'react';
import { Link } from 'wouter';
import type { Locale } from '@/i18n/translations';

interface CtaBandProps {
  locale: Locale;
  t: Record<string, string>;
}

export function CtaBand({ locale, t }: CtaBandProps) {
  const contactPath = `/${locale}/contact`;
  const [btn1Hovered, setBtn1Hovered] = useState(false);
  const [btn2Hovered, setBtn2Hovered] = useState(false);

  return (
    <section style={{
      background: '#DE131E',
      color: '#fff',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decorative SVG */}
      <svg
        viewBox="0 0 1400 300"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: .35,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <ellipse cx="1150" cy="150" rx="360" ry="150" fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="2" />
        <ellipse cx="1250" cy="150" rx="230" ry="96" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
      </svg>

      {/* Content */}
      <div style={{
        padding: '104px 32px',
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}>
        <div className="home-cta-grid">
          {/* Left */}
          <div>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(34px,3.8vw,58px)',
              lineHeight: 1.05,
              letterSpacing: '-1.3px',
              color: '#fff',
              maxWidth: '20ch',
              marginBottom: '16px',
            }}>
              {t.ctaBandHeading}
            </h2>
            <p style={{
              fontSize: '19px',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,.85)',
              maxWidth: '52ch',
            }}>
              {t.ctaBandText}
            </p>
          </div>

          {/* Right — buttons */}
          <div className="home-cta-buttons" style={{
            display: 'flex',
            gap: '14px',
            alignItems: 'center',
            justifyContent: 'flex-end',
            flexWrap: 'wrap',
          }}>
            <Link
              href={contactPath}
              onMouseEnter={() => setBtn1Hovered(true)}
              onMouseLeave={() => setBtn1Hovered(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '19px 30px',
                background: '#fff',
                color: '#111111',
                borderRadius: '4px',
                fontWeight: 500,
                fontSize: '15px',
                letterSpacing: '.8px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transform: btn1Hovered ? 'translateY(-1px)' : 'translateY(0)',
                transition: 'transform .15s ease',
              }}
            >
              {t.ctaBandButton1}
            </Link>
            <Link
              href={contactPath}
              onMouseEnter={() => setBtn2Hovered(true)}
              onMouseLeave={() => setBtn2Hovered(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '19px 30px',
                border: `1px solid ${btn2Hovered ? '#fff' : 'rgba(255,255,255,.55)'}`,
                background: 'transparent',
                color: '#fff',
                borderRadius: '4px',
                fontWeight: 500,
                fontSize: '15px',
                letterSpacing: '.8px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'border-color .15s ease',
              }}
            >
              {t.ctaBandButton2}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
