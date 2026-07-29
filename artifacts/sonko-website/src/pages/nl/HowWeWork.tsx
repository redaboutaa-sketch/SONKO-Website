import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { Link } from 'wouter';

const NL_NOTES = [
  'Gebruik ons offerteformulier of bel direct.',
  'Offertes binnen 24 uur.',
  'Orderbevestiging met alle details.',
  'Tracking en directe communicatie.',
];

export default function HowWeWorkNL() {
  const locale = useLocale();
  const t = useTranslations(locale);

  const steps = [
    { number: '01', title: t.step1Title, text: t.step1Text, note: NL_NOTES[0] },
    { number: '02', title: t.step2Title, text: t.step2Text, note: NL_NOTES[1] },
    { number: '03', title: t.step3Title, text: t.step3Text, note: NL_NOTES[2] },
    { number: '04', title: t.step4Title, text: t.step4Text, note: NL_NOTES[3] },
  ];

  return (
    <>
      <SEO
        title="Onze Werkwijze | Internationale Beverage Sourcing | SONKO"
        description="Van aanvraag en sourcing tot offerte, transport en levering: ontdek hoe SONKO internationale drankleveringen organiseert."
        locale={locale}
      />

      {/* Section 1: Header + process line SVG */}
      <section style={{ borderBottom: '1px solid #E5E5E5' }}>
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: 'clamp(56px,7vw,88px) 32px 64px',
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)',
            gap: '64px',
            alignItems: 'flex-end',
          }}
          className="how-header-grid"
        >
          {/* Left: eyebrow + h1 + lead */}
          <div>
            <p style={{
              fontWeight: 500,
              fontSize: '15px',
              lineHeight: '19.5px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#DE131E',
              marginBottom: '20px',
            }}>
              HOE WIJ WERKEN
            </p>
            <h1 style={{
              fontWeight: 600,
              fontSize: 'clamp(36px,4.6vw,72px)',
              lineHeight: 1.03,
              letterSpacing: '-1.6px',
              color: '#111111',
              marginBottom: '24px',
            }}>
              {t.howWeWorkHeroHeading}
            </h1>
            <p style={{
              fontSize: '19px',
              lineHeight: 1.7,
              color: '#202124',
              maxWidth: '56ch',
            }}>
              {t.howWeWorkIntro}
            </p>
          </div>
          {/* Right: SVG process line */}
          <div style={{ height: '180px' }}>
            <svg viewBox="0 0 480 180" width="100%" height="180" style={{ display: 'block' }}>
              {/* Static grey baseline */}
              <line x1="0" y1="140" x2="480" y2="140" stroke="#E5E5E5" strokeWidth="2" />
              {/* Animated red dashed line */}
              <line
                x1="0" y1="140" x2="480" y2="140"
                stroke="#DE131E"
                strokeWidth="2"
                strokeDasharray="14 18"
                style={{ animation: 's-dash 14s linear infinite' }}
              />
              {/* Five nodes */}
              <circle cx="20" cy="140" r="6" fill="#DE131E" />
              <circle cx="135" cy="140" r="6" fill="#DE131E" />
              <circle cx="250" cy="140" r="6" fill="#DE131E" />
              <circle cx="365" cy="140" r="6" fill="#DE131E" />
              <circle cx="465" cy="140" r="6" fill="#DE131E" />
            </svg>
          </div>
        </div>
      </section>

      {/* Section 2: Detail Rows */}
      <section style={{ borderBottom: '1px solid #E5E5E5' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px' }}>
          {steps.map((step) => (
            <div
              key={step.number}
              data-reveal
              style={{
                display: 'grid',
                gridTemplateColumns: '140px minmax(0,1fr) minmax(0,1fr)',
                gap: '40px',
                padding: '56px 0',
                borderBottom: '1px solid #E5E5E5',
                alignItems: 'start',
              }}
              className="how-detail-row"
            >
              {/* Col 1: ghost number */}
              <div style={{
                fontWeight: 600,
                fontSize: 'clamp(44px,4.4vw,72px)',
                lineHeight: 1,
                letterSpacing: '-2.4px',
                color: '#F5F5F5',
                WebkitTextStroke: '1px #E5E5E5',
                fontFamily: 'inherit',
              }}>
                {step.number}
              </div>
              {/* Col 2: title + body */}
              <div>
                <h2 style={{
                  fontWeight: 500,
                  fontSize: 'clamp(24px,2.3vw,34px)',
                  lineHeight: 1.15,
                  letterSpacing: '-.8px',
                  color: '#111111',
                  marginBottom: '16px',
                }}>
                  {step.title}
                </h2>
                <p style={{
                  fontSize: '16px',
                  lineHeight: '25.6px',
                  color: '#202124',
                  maxWidth: '46ch',
                  margin: 0,
                }}>
                  {step.text}
                </p>
              </div>
              {/* Col 3: note block */}
              <div style={{
                borderLeft: '2px solid #DE131E',
                padding: '4px 0 4px 24px',
                fontSize: '14px',
                lineHeight: '22.4px',
                color: '#202124',
                maxWidth: '46ch',
              }}>
                {step.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Red CTA Strip */}
      <section style={{ background: '#DE131E', padding: '88px 32px' }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '32px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <h2 style={{
            fontWeight: 600,
            fontSize: 'clamp(34px,3.8vw,58px)',
            lineHeight: 1.05,
            letterSpacing: '-1.3px',
            color: '#fff',
            maxWidth: '20ch',
            margin: 0,
          }}>
            Klaar om samen te werken?
          </h2>
          <Link
            href={`/${locale}/contact`}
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
              transition: 'transform .15s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}
            data-testid="button-how-cta"
          >
            NEEM CONTACT OP →
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes s-dash {
          to { stroke-dashoffset: -1200; }
        }
        @media (max-width: 1100px) {
          .how-header-grid {
            grid-template-columns: 1fr !important;
          }
          .how-detail-row {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 720px) {
          .how-detail-row {
            padding: 56px 0 !important;
          }
        }
      `}</style>
    </>
  );
}
