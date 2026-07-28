import { useState } from 'react';
import { Link } from 'wouter';
import type { Locale } from '@/i18n/translations';

interface WhySonkoSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

interface BenefitRowProps {
  number: string;
  title: string;
  body: string;
}

function BenefitRow({ number, title, body }: BenefitRowProps) {
  return (
    <div
      data-reveal
      style={{
        display: 'grid',
        gridTemplateColumns: '64px minmax(0,1fr)',
        gap: '24px',
        padding: '28px 0',
        borderTop: '1px solid rgba(255,255,255,.14)',
      }}
    >
      <div style={{
        fontFamily: 'monospace',
        fontSize: '12px',
        color: '#DE131E',
        letterSpacing: '1px',
        paddingTop: '6px',
      }}>
        {number}
      </div>
      <div>
        <div style={{
          fontWeight: 500,
          fontSize: '24px',
          lineHeight: 1.25,
          letterSpacing: '-.5px',
          color: '#fff',
          marginBottom: '12px',
        }}>
          {title}
        </div>
        <div style={{
          fontSize: '16px',
          lineHeight: '25.6px',
          color: 'rgba(255,255,255,.7)',
          maxWidth: '62ch',
        }}>
          {body}
        </div>
      </div>
    </div>
  );
}

export function WhySonkoSection({ locale, t }: WhySonkoSectionProps) {
  const whyPath = locale === 'nl' ? '/nl/waarom-sonko' : '/en/why-sonko';
  const [btnHovered, setBtnHovered] = useState(false);

  return (
    <section style={{
      background: '#111111',
      color: '#fff',
      padding: '112px 32px',
      borderBottom: '1px solid rgba(255,255,255,.14)',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div className="home-why-grid">
          {/* Left */}
          <div data-reveal>
            <div style={{
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#DE131E',
              marginBottom: '20px',
            }}>
              {t.whySonkoEyebrow}
            </div>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(34px,3.6vw,56px)',
              lineHeight: 1.06,
              letterSpacing: '-1.2px',
              color: '#fff',
              marginBottom: '28px',
            }}>
              {t.whySonkoHeading}
            </h2>
            <Link
              href={whyPath}
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '16px 24px',
                border: `1px solid ${btnHovered ? '#fff' : 'rgba(255,255,255,.3)'}`,
                background: btnHovered ? '#fff' : 'transparent',
                color: btnHovered ? '#111111' : '#fff',
                borderRadius: '4px',
                fontWeight: 500,
                fontSize: '14px',
                letterSpacing: '.6px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'border-color .15s ease, background .15s ease, color .15s ease',
              }}
            >
              {t.whySonkoButton}
            </Link>
          </div>

          {/* Right — 5 benefit rows */}
          <div>
            <BenefitRow number="01" title={t.benefit1Title} body={t.benefit1Text} />
            <BenefitRow number="02" title={t.benefit2Title} body={t.benefit2Text} />
            <BenefitRow number="03" title={t.benefit3Title} body={t.benefit3Text} />
            <BenefitRow number="04" title={t.benefit4Title} body={t.benefit4Text} />
            <BenefitRow number="05" title={t.benefit5Title} body={t.benefit5Text} />
          </div>
        </div>
      </div>
    </section>
  );
}
