import { useState } from 'react';
import { Link } from 'wouter';
import type { Locale } from '@/i18n/translations';

interface HowWeWorkSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

interface StepCardProps {
  number: string;
  title: string;
  body: string;
}

function StepCard({ number, title, body }: StepCardProps) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #E5E5E5',
      borderRadius: '8px',
      padding: '28px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}>
      {/* Top row: dot + line */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          background: '#DE131E',
          flex: '0 0 auto',
        }} />
        <div style={{ flex: 1, height: '1px', background: '#E5E5E5' }} />
      </div>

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
        fontSize: '19px',
        lineHeight: 1.25,
        letterSpacing: '-.4px',
        color: '#111111',
      }}>
        {title}
      </div>
      <div style={{ fontSize: '14px', lineHeight: '22.4px', color: '#202124' }}>
        {body}
      </div>
    </div>
  );
}

export function HowWeWorkSection({ locale, t }: HowWeWorkSectionProps) {
  const howPath = locale === 'nl' ? '/nl/werkwijze' : '/en/how-we-work';
  const [ctaHovered, setCtaHovered] = useState(false);

  const eyebrow = locale === 'nl' ? 'HOE WIJ WERKEN' : 'HOW WE WORK';
  const heading = locale === 'nl' ? 'Van aanvraag tot levering' : 'From request to delivery';
  const ctaLabel = locale === 'nl' ? 'Bekijk onze werkwijze →' : 'See how we work →';

  return (
    <section style={{ background: '#F5F5F5', padding: '112px 32px', borderBottom: '1px solid #E5E5E5' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ maxWidth: '680px', marginBottom: '56px' }}>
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
            fontSize: 'clamp(34px,3.6vw,56px)',
            lineHeight: 1.06,
            letterSpacing: '-1.2px',
            color: '#111111',
          }}>
            {heading}
          </h2>
        </div>

        {/* 4/5-up grid — show 4 steps */}
        <div data-reveal className="home-steps-grid">
          <StepCard number="01" title={t.step1Title} body={t.step1Text} />
          <StepCard number="02" title={t.step2Title} body={t.step2Text} />
          <StepCard number="03" title={t.step3Title} body={t.step3Text} />
          <StepCard number="04" title={t.step4Title} body={t.step4Text} />
        </div>

        {/* Text CTA */}
        <div style={{ marginTop: '32px' }}>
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
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
