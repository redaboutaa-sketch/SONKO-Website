import { useState } from 'react';
import { Link } from 'wouter';
import type { Locale } from '@/i18n/translations';

interface NetworkSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

export function NetworkSection({ locale, t }: NetworkSectionProps) {
  const howPath = locale === 'nl' ? '/nl/werkwijze' : '/en/how-we-work';
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <section style={{ padding: '112px 32px', borderBottom: '1px solid #E5E5E5' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div className="home-network-grid">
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
              {t.networkEyebrow}
            </div>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(34px,3.6vw,52px)',
              lineHeight: 1.07,
              letterSpacing: '-1.1px',
              color: '#111111',
              marginBottom: '24px',
            }}>
              {t.networkHeading}
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '25.6px',
              color: '#202124',
              maxWidth: '56ch',
              marginBottom: '32px',
            }}>
              {t.networkText}
            </p>

            {/* Bullet list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
              {[t.networkBullet1, t.networkBullet2, t.networkBullet3, t.networkBullet4].map((bullet, i) => (
                <div key={i} style={{ display: 'flex', gap: '14px', alignItems: 'baseline' }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#DE131E',
                    flex: '0 0 auto',
                    marginTop: '6px',
                  }} />
                  <span style={{ fontSize: '14px', lineHeight: '22.4px', color: '#202124' }}>
                    {bullet}
                  </span>
                </div>
              ))}
            </div>

            {/* Text CTA */}
            <Link
              href={howPath}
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
              {t.networkLink}
            </Link>
          </div>

          {/* Right — SVG map */}
          <div data-reveal style={{
            background: '#F5F5F5',
            border: '1px solid #E5E5E5',
            borderRadius: '8px',
            padding: '32px',
            aspectRatio: '5/4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg viewBox="0 0 520 420" style={{ width: '100%', height: '100%' }}>
              {/* Europe outline */}
              <polygon
                points="80,60 200,40 260,80 280,120 240,160 200,180 160,200 120,180 80,160 60,120 80,60"
                fill="none"
                stroke="#E5E5E5"
                strokeWidth="1.5"
              />
              {/* North Africa */}
              <polygon
                points="60,220 280,210 300,280 260,320 200,340 140,320 80,300 60,260 60,220"
                fill="none"
                stroke="#E5E5E5"
                strokeWidth="1.5"
              />
              {/* Middle East */}
              <polygon
                points="300,200 400,180 440,220 420,280 380,300 340,280 300,260 300,200"
                fill="none"
                stroke="#E5E5E5"
                strokeWidth="1.5"
              />

              {/* Route A: Amsterdam → Mediterranean */}
              <path
                d="M 160 100 C 180 140, 240 180, 280 240 S 340 300, 360 340"
                fill="none"
                stroke="#DE131E"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="8 12"
                style={{ animation: 's-dash 18s linear infinite' }}
              />
              {/* Route B: Amsterdam → Middle East */}
              <path
                d="M 160 100 C 200 120, 280 160, 340 200 S 400 240, 420 260"
                fill="none"
                stroke="#DE131E"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="8 12"
                style={{ animation: 's-dash 22s linear infinite' }}
              />

              {/* Amsterdam node halo */}
              <circle
                cx="160" cy="100" r="14"
                fill="#DE131E"
                opacity=".25"
                style={{ animation: 's-pulse 3.4s ease-in-out infinite' }}
              />
              {/* Amsterdam node solid */}
              <circle cx="160" cy="100" r="6" fill="#DE131E" />

              {/* EU node halo */}
              <circle
                cx="280" cy="200" r="14"
                fill="#DE131E"
                opacity=".25"
                style={{ animation: 's-pulse 3.4s ease-in-out infinite', animationDelay: '.9s' }}
              />
              {/* EU node */}
              <circle cx="280" cy="200" r="6" fill="#DE131E" />

              {/* Export node */}
              <circle cx="400" cy="280" r="6" fill="#DE131E" />

              {/* Labels */}
              <text x="170" y="96" fontFamily="monospace" fontSize="13" fill="#202124" letterSpacing="1">Amsterdam</text>
              <text x="290" y="196" fontFamily="monospace" fontSize="13" fill="#202124" letterSpacing="1">EU</text>
              <text x="370" y="300" fontFamily="monospace" fontSize="13" fill="#202124" letterSpacing="1">Export</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
