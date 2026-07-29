import type React from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import truckImg from '@assets/sonko_images/truck.jpg';
import { Link } from 'wouter';

/* ── eyebrow ─────────────────────────────────────────────── */
const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p style={{
    fontWeight: 500,
    fontSize: '15px',
    lineHeight: '19.5px',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    color: '#DE131E',
    marginBottom: '20px',
    marginTop: 0,
  }}>{children}</p>
);

export default function ServicesNL() {
  const locale = useLocale();
  const t = useTranslations(locale);

  const services = [
    { number: '01', title: t.service1Title, text: t.service1Text },
    { number: '02', title: t.service2Title, text: t.service2Text },
    { number: '03', title: t.service3Title, text: t.service3Text },
    { number: '04', title: t.service4Title, text: t.service4Text },
    { number: '05', title: t.service5Title, text: t.service5Text },
    { number: '06', title: t.service6Title, text: t.service6Text },
  ];

  return (
    <>
      <SEO
        title="Frisdrank Import, Export & Internationale Distributie | SONKO"
        description="SONKO verzorgt internationale sourcing, palletleveringen, complete vrachtwagens, containers en import- en exportleveringen."
        locale={locale}
      />

      {/* ── Section 1: Page Header ── */}
      <section style={{ padding: '88px 32px 72px', borderBottom: '1px solid #E5E5E5' }} className="sonko-page-header">
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <Eyebrow>ONZE DIENSTEN</Eyebrow>
          <h1 style={{
            fontWeight: 600,
            fontSize: 'clamp(36px,4.6vw,72px)',
            lineHeight: 1.03,
            letterSpacing: '-1.6px',
            maxWidth: '16ch',
            color: '#111111',
            marginBottom: '24px',
            marginTop: 0,
          }}>{t.servicesHeroHeading}</h1>
          <p style={{ fontSize: '19px', lineHeight: 1.7, maxWidth: '64ch', color: '#202124', margin: 0 }}>
            {t.servicesIntro}
          </p>
        </div>
      </section>

      {/* ── Section 2: Service rows ── */}
      <section style={{ borderBottom: '1px solid #E5E5E5' }}>
        <div style={{ padding: '0 32px', maxWidth: '1400px', margin: '0 auto' }} className="sonko-services-outer">
          {services.map((svc) => (
            <div
              key={svc.number}
              data-reveal
              style={{
                display: 'grid',
                gridTemplateColumns: '110px minmax(0,1fr) minmax(0,1fr)',
                gap: '40px',
                alignItems: 'start',
                padding: '44px 0',
                borderBottom: '1px solid #E5E5E5',
              }}
              className="sonko-service-row"
            >
              {/* Col 1: number */}
              <div style={{
                fontFamily: "'WFVisualSans-Mono','Inconsolata',ui-monospace,monospace",
                fontSize: '14px',
                color: '#DE131E',
                letterSpacing: '1px',
                paddingTop: '8px',
              }}>{svc.number}</div>
              {/* Col 2: title */}
              <h2 style={{
                fontWeight: 500,
                fontSize: 'clamp(24px,2.3vw,34px)',
                lineHeight: 1.15,
                letterSpacing: '-.8px',
                color: '#111111',
                margin: 0,
              }}>{svc.title}</h2>
              {/* Col 3: body */}
              <p style={{
                fontSize: '16px',
                lineHeight: '25.6px',
                color: '#202124',
                maxWidth: '56ch',
                margin: 0,
              }}>{svc.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 3: Split (image ↔ text) ── */}
      <section style={{ background: '#F5F5F5', padding: '96px 32px' }} className="sonko-products-section">
        <div
          data-reveal
          style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '64px', alignItems: 'center' }}
          className="sonko-products-grid"
        >
          {/* Left: image */}
          <div style={{ aspectRatio: '4/3', borderRadius: '8px', overflow: 'hidden', background: '#fff' }}>
            <img src={truckImg} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="SONKO transport" />
          </div>
          {/* Right: text */}
          <div>
            <Eyebrow>TRANSPORT & LOGISTIEK</Eyebrow>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(30px,3.2vw,48px)',
              lineHeight: 1.07,
              letterSpacing: '-1px',
              color: '#111111',
              marginBottom: '24px',
              marginTop: 0,
            }}>Wij organiseren het geheel</h2>
            <p style={{ fontSize: '16px', lineHeight: '25.6px', maxWidth: '54ch', color: '#202124', marginBottom: '32px', marginTop: 0 }}>
              Van het ophalen bij de leverancier tot aan de eindbestemming — SONKO coördineert transport, documentatie en communicatie.
            </p>
            <Link href={`/${locale}/contact`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '18px 28px',
                background: '#DE131E',
                color: '#fff',
                borderRadius: '4px',
                fontWeight: 500,
                fontSize: '14px',
                letterSpacing: '.6px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background .15s ease, transform .15s ease',
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.background = '#B60F18'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.background = '#DE131E'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              OFFERTE AANVRAGEN →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
