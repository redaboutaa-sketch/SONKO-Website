import { useState } from 'react';
import { Link } from 'wouter';
import type { Locale } from '@/i18n/translations';
import warehouseImg from '@assets/sonko_images/warehouse.jpg';

interface MissionSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

export function MissionSection({ locale, t }: MissionSectionProps) {
  const aboutPath = locale === 'nl' ? '/nl/over-sonko' : '/en/about';
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <section style={{ borderBottom: '1px solid #E5E5E5' }}>
      <div style={{ padding: '0 32px', maxWidth: '1400px', margin: '0 auto' }}>
        <div data-reveal className="home-mission-grid" style={{ padding: '112px 0' }}>
          {/* Left — warehouse image */}
          <div style={{
            aspectRatio: '3/2',
            borderRadius: '8px',
            overflow: 'hidden',
            background: '#F5F5F5',
          }}>
            <img
              src={warehouseImg}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              alt="SONKO warehouse"
            />
          </div>

          {/* Right — text */}
          <div>
            <div style={{
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#DE131E',
              marginBottom: '20px',
            }}>
              {t.missionEyebrow}
            </div>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(32px,3.4vw,52px)',
              lineHeight: 1.07,
              letterSpacing: '-1.1px',
              color: '#111111',
              marginBottom: '24px',
            }}>
              {t.missionHeading}
            </h2>
            <p style={{
              fontSize: '19px',
              lineHeight: 1.7,
              color: '#202124',
              maxWidth: '56ch',
              marginBottom: '32px',
            }}>
              {t.missionText}
            </p>
            <Link
              href={aboutPath}
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
              style={{
                display: 'inline-block',
                borderBottom: '1px solid #DE131E',
                paddingBottom: '6px',
                fontWeight: 500,
                fontSize: '15px',
                color: ctaHovered ? '#DE131E' : '#111111',
                textDecoration: 'none',
                transition: 'color .15s ease',
              }}
            >
              {t.missionLink}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
