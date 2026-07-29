import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { Link } from 'wouter';
import truckImg from '@assets/sonko_images/truck.jpg';

export default function WhySonkoNL() {
  const locale = useLocale();
  const t = useTranslations(locale);

  const benefits = [
    { number: '01', title: t.benefit1Title, text: t.benefit1Text },
    { number: '02', title: t.benefit2Title, text: t.benefit2Text },
    { number: '03', title: t.benefit3Title, text: t.benefit3Text },
    { number: '04', title: t.benefit4Title, text: t.benefit4Text },
    { number: '05', title: t.benefit5Title, text: t.benefit5Text },
  ];

  return (
    <>
      <SEO
        title="Waarom SONKO | Uw Internationale Drankenpartner"
        description="Internationaal netwerk, logistieke expertise, snelle communicatie en competitieve voorwaarden voor professionele afnemers."
        locale={locale}
      />

      {/* Section 1: Page Header */}
      <section style={{ background: '#F5F5F5', borderBottom: '1px solid #E5E5E5' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: 'clamp(56px,7vw,88px) 32px' }}>
          <p style={{
            fontWeight: 500,
            fontSize: '15px',
            lineHeight: '19.5px',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#DE131E',
            marginBottom: '20px',
          }}>
            WAAROM SONKO
          </p>
          <h1 style={{
            fontWeight: 600,
            fontSize: 'clamp(36px,4.6vw,72px)',
            lineHeight: 1.03,
            letterSpacing: '-1.6px',
            color: '#111111',
            maxWidth: '18ch',
            marginBottom: '24px',
          }}>
            {t.whySonkoHeroHeading}
          </h1>
          <p style={{
            fontSize: '16px',
            lineHeight: '25.6px',
            color: '#202124',
            maxWidth: '56ch',
          }}>
            {t.whySonkoIntro}
          </p>
        </div>
      </section>

      {/* Section 2: Benefit Rows */}
      <section style={{ borderBottom: '1px solid #E5E5E5' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px' }}>
          {benefits.map((benefit) => (
            <div
              key={benefit.number}
              data-reveal
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0,.9fr) minmax(0,1.1fr)',
                gap: '56px',
                padding: '56px 0',
                borderBottom: '1px solid #E5E5E5',
                alignItems: 'baseline',
              }}
              className="why-benefit-row"
            >
              {/* Left: number + title */}
              <div style={{ display: 'flex', gap: '24px', alignItems: 'baseline' }}>
                <span style={{
                  fontWeight: 600,
                  fontSize: 'clamp(40px,4vw,64px)',
                  lineHeight: 1,
                  letterSpacing: '-2px',
                  color: '#DE131E',
                  flex: '0 0 auto',
                }}>
                  {benefit.number}
                </span>
                <h2 style={{
                  fontWeight: 500,
                  fontSize: 'clamp(24px,2.4vw,36px)',
                  lineHeight: 1.15,
                  letterSpacing: '-.8px',
                  color: '#111111',
                  margin: 0,
                }}>
                  {benefit.title}
                </h2>
              </div>
              {/* Right: body text */}
              <p style={{
                fontSize: '18px',
                lineHeight: 1.75,
                color: '#202124',
                maxWidth: '60ch',
                margin: 0,
              }}>
                {benefit.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Split CTA */}
      <section style={{ padding: '96px 32px', borderBottom: '1px solid #E5E5E5' }}>
        <div
          data-reveal
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
            gap: '64px',
            alignItems: 'center',
          }}
          className="why-split-grid"
        >
          {/* Left: image */}
          <div style={{
            aspectRatio: '3/2',
            borderRadius: '8px',
            overflow: 'hidden',
            background: '#F5F5F5',
          }}>
            <img
              src={truckImg}
              alt="SONKO logistics"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          {/* Right: text + CTA */}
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
              KLAAR OM TE STARTEN?
            </p>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(30px,3.2vw,48px)',
              lineHeight: 1.07,
              letterSpacing: '-1px',
              color: '#111111',
              marginBottom: '24px',
            }}>
              Vraag vandaag nog een offerte aan
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '25.6px',
              color: '#202124',
              maxWidth: '52ch',
              marginBottom: '32px',
            }}>
              Ons team verwerkt uw aanvraag binnen 24 uur en komt terug met een scherpe offerte.
            </p>
            <Link
              href={`/${locale}/contact`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '19px 32px',
                background: '#DE131E',
                color: '#fff',
                borderRadius: '4px',
                fontWeight: 500,
                fontSize: '15px',
                letterSpacing: '.8px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background .15s ease, transform .15s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#B60F18';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#DE131E';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
              data-testid="button-why-cta"
            >
              OFFERTE AANVRAGEN →
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1100px) {
          .why-benefit-row {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .why-split-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 720px) {
          .why-benefit-row {
            padding: 56px 0 !important;
          }
        }
      `}</style>
    </>
  );
}
