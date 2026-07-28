import { useState } from 'react';
import type { Locale } from '@/i18n/translations';

interface BuyersSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

interface ChipProps {
  label: string;
}

function Chip({ label }: ChipProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? '#DE131E' : '#E5E5E5'}`,
        borderRadius: '4px',
        padding: '16px 22px',
        fontWeight: 500,
        fontSize: '18px',
        lineHeight: 1.2,
        letterSpacing: '-.3px',
        color: hovered ? '#fff' : '#202124',
        background: hovered ? '#DE131E' : '#fff',
        cursor: 'default',
        transition: 'background .15s ease, color .15s ease, border-color .15s ease',
      }}
    >
      {label}
    </div>
  );
}

export function BuyersSection({ locale, t }: BuyersSectionProps) {
  const eyebrow = locale === 'nl' ? 'VOOR WIE WIJ WERKEN' : 'WHO WE WORK FOR';
  const heading = locale === 'nl' ? 'Professionele partijen wereldwijd' : 'Professional buyers worldwide';
  const lead = locale === 'nl'
    ? 'SONKO levert uitsluitend aan professionele partijen. Geen consumentenverkoop.'
    : 'SONKO supplies exclusively to professional parties. No consumer sales.';

  return (
    <section style={{ padding: '112px 32px', borderBottom: '1px solid #E5E5E5' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div data-reveal className="home-buyers-grid">
          {/* Left */}
          <div>
            <div style={{
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#DE131E',
              marginBottom: '20px',
            }}>
              {eyebrow}
            </div>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(32px,3.2vw,48px)',
              lineHeight: 1.07,
              letterSpacing: '-1px',
              color: '#111111',
              maxWidth: '16ch',
              marginBottom: '20px',
            }}>
              {heading}
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '25.6px',
              color: '#202124',
              maxWidth: '44ch',
            }}>
              {lead}
            </p>
          </div>

          {/* Right — chip cloud */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignContent: 'flex-start' }}>
            <Chip label={t.aboutCustomerType1} />
            <Chip label={t.aboutCustomerType2} />
            <Chip label={t.aboutCustomerType3} />
            <Chip label={t.aboutCustomerType4} />
            <Chip label={t.aboutCustomerType5} />
          </div>
        </div>
      </div>
    </section>
  );
}
