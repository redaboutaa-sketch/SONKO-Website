import type React from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import warehouseImg from '@assets/sonko_images/warehouse.jpg';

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

export default function AboutNL() {
  const locale = useLocale();
  const t = useTranslations(locale);

  const timelineItems = [
    {
      title: 'Importeurs',
      body: 'Directe toegang tot A-merken op Europese en mondiale schaal.',
    },
    {
      title: 'Exporteurs',
      body: 'Zending naar bestemmingen buiten Europa met de juiste documentatie.',
    },
    {
      title: 'Groothandels & C&C',
      body: 'Flexibele volumes voor groothandels en Cash & Carry-ketens.',
    },
    {
      title: 'Distributeurs & Ketens',
      body: 'Structurele bevoorrading voor distributeurs en internationale supermarktgroepen.',
    },
  ];

  return (
    <>
      <SEO
        title="Over SONKO | Internationale Handel & Logistiek"
        description="Leer meer over SONKO en onze expertise in internationale frisdrankhandel, sourcing, transport en logistiek."
        locale={locale}
      />

      {/* ── Section 1: Page Header + overlap image ── */}
      <section style={{ padding: '88px 32px 0' }} className="sonko-page-header">
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <Eyebrow>OVER ONS</Eyebrow>
          <h1 style={{
            fontWeight: 600,
            fontSize: 'clamp(38px,5.2vw,80px)',
            lineHeight: 1.02,
            letterSpacing: '-2px',
            maxWidth: '14ch',
            color: '#111111',
            marginBottom: '40px',
            marginTop: 0,
          }}>{t.aboutHeroHeading}</h1>

          {/* Overlap image */}
          <div
            style={{ aspectRatio: '21/9', borderRadius: '8px', overflow: 'hidden', background: '#F5F5F5', marginBottom: '-80px' }}
            className="sonko-about-image"
          >
            <img
              src={warehouseImg}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              alt="SONKO warehouse"
            />
          </div>
        </div>
      </section>

      {/* ── Section 2: Lead + body ── */}
      <section style={{ paddingTop: '120px', borderBottom: '1px solid #E5E5E5' }} className="sonko-products-section">
        <div
          data-reveal
          style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.2fr)', gap: '72px', alignItems: 'start', paddingBottom: '96px', padding: '0 32px 96px' }}
          className="sonko-products-grid"
        >
          {/* Left: lead */}
          <p style={{
            fontWeight: 500,
            fontSize: 'clamp(22px,2vw,28px)',
            lineHeight: 1.45,
            letterSpacing: '-.6px',
            color: '#202124',
            maxWidth: '44ch',
            margin: 0,
          }}>
            SONKO is een internationale groothandel in A-merk soft drinks, gevestigd in Amsterdam.
          </p>
          {/* Right: two paragraphs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p style={{ fontSize: '18px', lineHeight: 1.75, color: '#202124', margin: 0 }}>
              {t.aboutWhoText}
            </p>
            <p style={{ fontSize: '18px', lineHeight: 1.75, color: '#202124', margin: 0 }}>
              {t.aboutB2BNote}
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 3: Pull-quote ── */}
      <section style={{ background: '#111111', color: '#fff', padding: '96px 32px', borderBottom: '1px solid rgba(255,255,255,.14)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <p style={{
            fontWeight: 600,
            fontSize: 'clamp(28px,3.4vw,52px)',
            lineHeight: 1.15,
            letterSpacing: '-1.2px',
            maxWidth: '24ch',
            color: '#fff',
            margin: 0,
          }}>
            Wij zijn geen consumentenverkoper — wij zijn uw handelspartner voor volume en continuïteit.
          </p>
        </div>
      </section>

      {/* ── Section 4: Timeline (customer types) ── */}
      <section style={{ padding: '96px 32px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <Eyebrow>VOOR WIE WIJ WERKEN</Eyebrow>
          <h2 style={{
            fontWeight: 600,
            fontSize: 'clamp(30px,3.2vw,48px)',
            lineHeight: 1.07,
            letterSpacing: '-1px',
            color: '#111111',
            marginBottom: '48px',
            marginTop: 0,
          }}>{t.aboutCustomersHeading}</h2>

          <div
            data-reveal
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '24px' }}
            className="sonko-timeline-grid"
          >
            {timelineItems.map((item) => (
              <div key={item.title} style={{ borderTop: '2px solid #DE131E', paddingTop: '24px' }}>
                <h3 style={{
                  fontWeight: 500,
                  fontSize: '21px',
                  lineHeight: 1.25,
                  letterSpacing: '-.4px',
                  color: '#111111',
                  marginBottom: '12px',
                  marginTop: 0,
                }}>{item.title}</h3>
                <p style={{ fontSize: '14px', lineHeight: '22.4px', color: '#202124', margin: 0 }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
