import { useState } from 'react';

interface AboutStripProps {
  t: Record<string, string>;
}

function HairlineCell({ number, title, text }: { number: string; title: string; text: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? '#F5F5F5' : '#fff',
        padding: '28px 24px',
        transition: 'background .15s ease',
      }}
    >
      <div style={{
        fontSize: '12.8px',
        fontWeight: 550,
        letterSpacing: '1.2px',
        textTransform: 'uppercase',
        color: '#DE131E',
        marginBottom: '14px',
      }}>
        {number}
      </div>
      <div style={{
        fontWeight: 500,
        fontSize: '18px',
        lineHeight: 1.3,
        color: '#111111',
        marginBottom: '10px',
      }}>
        {title}
      </div>
      <div style={{ fontSize: '14px', lineHeight: '22.4px', color: '#202124' }}>
        {text}
      </div>
    </div>
  );
}

export function AboutStrip({ t }: AboutStripProps) {
  return (
    <section style={{ padding: '112px 32px', borderBottom: '1px solid #E5E5E5' }}>
      <div data-reveal style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div className="home-about-grid">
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
              {t.aboutEyebrow}
            </div>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(34px,3.6vw,56px)',
              lineHeight: 1.06,
              letterSpacing: '-1.2px',
              color: '#111111',
            }}>
              {t.aboutHeading}
            </h2>
          </div>

          {/* Right */}
          <div>
            <p style={{
              fontSize: '19px',
              lineHeight: 1.7,
              color: '#202124',
              maxWidth: '64ch',
              marginBottom: '40px',
            }}>
              {t.aboutText}
            </p>

            {/* Hairline grid */}
            <div className="home-about-hairline">
              <HairlineCell number="01" title={t.aboutCapability1} text={t.aboutCapability1Text} />
              <HairlineCell number="02" title={t.aboutCapability2} text={t.aboutCapability2Text} />
              <HairlineCell number="03" title={t.aboutCapability3} text={t.aboutCapability3Text} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
