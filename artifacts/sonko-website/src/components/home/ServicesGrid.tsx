import { useState } from 'react';

interface ServicesGridProps {
  t: Record<string, string>;
}

interface ServiceCardProps {
  number: string;
  title: string;
  body: string;
}

function ServiceCard({ number, title, body }: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? '#111111' : '#E5E5E5'}`,
        borderRadius: '8px',
        padding: '32px',
        minHeight: '200px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'border-color .15s ease, transform .2s cubic-bezier(.16,1,.3,1)',
      }}
    >
      <div style={{
        fontFamily: 'monospace',
        fontSize: '12px',
        color: '#DE131E',
        letterSpacing: '1px',
      }}>
        {number}
      </div>
      <div style={{
        fontWeight: 500,
        fontSize: '22px',
        lineHeight: 1.25,
        letterSpacing: '-.5px',
        color: '#111111',
      }}>
        {title}
      </div>
      <div style={{ fontSize: '16px', lineHeight: '25.6px', color: '#202124' }}>
        {body}
      </div>
    </div>
  );
}

export function ServicesGrid({ t }: ServicesGridProps) {
  return (
    <section style={{ padding: '112px 32px', borderBottom: '1px solid #E5E5E5' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ maxWidth: '720px', marginBottom: '56px' }}>
          <div style={{
            fontSize: '15px',
            fontWeight: 500,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#DE131E',
            marginBottom: '20px',
          }}>
            {t.servicesEyebrow}
          </div>
          <h2 style={{
            fontWeight: 600,
            fontSize: 'clamp(34px,3.6vw,56px)',
            lineHeight: 1.06,
            letterSpacing: '-1.2px',
            color: '#111111',
          }}>
            {t.servicesHeading}
          </h2>
        </div>

        {/* 3-up grid */}
        <div data-reveal className="home-services-grid">
          <ServiceCard number="01" title={t.service1Title} body={t.service1Text} />
          <ServiceCard number="02" title={t.service2Title} body={t.service2Text} />
          <ServiceCard number="03" title={t.service3Title} body={t.service3Text} />
        </div>
      </div>
    </section>
  );
}
