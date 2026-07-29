import type React from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import colaImg from '@assets/sonko_images/cola.jpg';
import energyImg from '@assets/sonko_images/energy.jpg';
import iceteaImg from '@assets/sonko_images/icetea.jpg';
import waterImg from '@assets/sonko_images/water.jpg';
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
  }}>{children}</p>
);

/* ── product row cards ───────────────────────────────────── */
interface ProductRowProps {
  img: string;
  alt: string;
  productKey: string;
  title: string;
  items: string[];
  microLabel: string;
  specs: string;
  id?: string;
}

function ProductRow({ img, alt, productKey, title, items, microLabel, specs, id }: ProductRowProps) {
  return (
    <div
      id={id}
      style={{
        border: '1px solid #E5E5E5',
        borderRadius: '8px',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.1fr)',
        transition: 'box-shadow .2s ease',
        scrollMarginTop: '88px',
      }}
      className="sonko-product-row"
      onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 18px 40px rgba(17,17,17,.09)')}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
    >
      {/* Image */}
      <div style={{ minHeight: '260px', background: '#F5F5F5', overflow: 'hidden' }}>
        <img src={img} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
      {/* Body */}
      <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <p style={{
          fontSize: '12.8px',
          fontWeight: 550,
          letterSpacing: '1.2px',
          textTransform: 'uppercase',
          color: '#DE131E',
          margin: 0,
        }}>{productKey}</p>
        <h3 style={{
          fontWeight: 500,
          fontSize: '26px',
          lineHeight: 1.2,
          letterSpacing: '-.6px',
          color: '#111111',
          margin: 0,
        }}>{title}</h3>
        <div style={{ fontSize: '16px', lineHeight: '25.6px', color: '#202124' }}>
          {items.map((item, i) => <div key={i}>{item}</div>)}
        </div>
        {/* Footer row */}
        <div style={{
          marginTop: 'auto',
          paddingTop: '20px',
          borderTop: '1px solid #E5E5E5',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{ fontSize: '12.8px', color: '#898989', letterSpacing: '.4px', textTransform: 'uppercase' }}>
            {microLabel}
          </span>
          <span style={{ fontSize: '14px', fontWeight: 500, color: '#202124' }}>{specs}</span>
        </div>
      </div>
    </div>
  );
}

export default function ProductsEN() {
  const locale = useLocale();
  const t = useTranslations(locale);

  return (
    <>
      <SEO
        title="Wholesale Soft Drinks & Mineral Water | SONKO"
        description="Explore SONKO's assortment of A-brand soft drinks, energy drinks and mineral water for wholesalers, importers and distributors."
        locale={locale}
      />

      {/* ── Section 1: Page Header ── */}
      <section style={{
        background: '#F5F5F5',
        padding: '88px 32px',
        borderBottom: '1px solid #E5E5E5',
      }} className="sonko-page-header">
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)', gap: '64px', alignItems: 'flex-end' }}
          className="sonko-products-header-grid">
          {/* Left */}
          <div>
            <Eyebrow>ASSORTMENT</Eyebrow>
            <h1 style={{
              fontWeight: 600,
              fontSize: 'clamp(36px,4.4vw,68px)',
              lineHeight: 1.04,
              letterSpacing: '-1.5px',
              maxWidth: '18ch',
              color: '#111111',
              marginBottom: '24px',
              marginTop: 0,
            }}>{t.productsHeroHeading}</h1>
            <p style={{ fontSize: '16px', lineHeight: '25.6px', maxWidth: '62ch', color: '#202124', margin: 0 }}>
              {t.productsIntro}
            </p>
          </div>
          {/* Right: B2B note */}
          <div style={{ borderLeft: '2px solid #DE131E', paddingLeft: '24px' }}>
            <p style={{ fontWeight: 500, fontSize: '20px', lineHeight: 1.25, letterSpacing: '-.4px', color: '#111111', marginBottom: '12px', marginTop: 0 }}>
              B2B only
            </p>
            <p style={{ fontSize: '14px', lineHeight: '22.4px', color: '#202124', margin: 0 }}>
              We supply exclusively to professional parties.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 2: Category rows ── */}
      <section style={{ padding: '96px 32px', borderBottom: '1px solid #E5E5E5' }} className="sonko-products-section">
        <div
          data-reveal
          style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '24px' }}
          className="sonko-products-grid"
        >
          <ProductRow
            id="cola"
            img={colaImg}
            alt="Pallets of Coca-Cola, Fanta and Sprite — wholesale distribution"
            productKey="COLA & LEMON"
            title="Carbonated drinks"
            items={['Coca-Cola', 'Fanta', 'Sprite', 'Pepsi', '7UP']}
            microLabel="Packaging"
            specs="FTL · 20ft/40ft · Pallet"
          />
          <ProductRow
            id="energy"
            img={energyImg}
            alt="Monster Energy and Red Bull cases — wholesale stock"
            productKey="ENERGY & SPORTS"
            title="Energy drinks"
            items={['Red Bull', 'Monster Energy']}
            microLabel="Packaging"
            specs="FTL · 20ft/40ft · Pallet"
          />
          <ProductRow
            id="ice-tea"
            img={iceteaImg}
            alt="Lipton Ice Tea and Schweppes wholesale stock"
            productKey="ICE TEA"
            title="Ice tea & mixers"
            items={['Lipton Ice Tea', 'Schweppes']}
            microLabel="Packaging"
            specs="FTL · 20ft/40ft · Pallet"
          />
          <ProductRow
            id="water"
            img={waterImg}
            alt="Evian and Spa mineral water pallets — export ready"
            productKey="STILL & SPARKLING WATER"
            title="Mineral water"
            items={['Spa', 'Evian']}
            microLabel="Packaging"
            specs="FTL · 20ft/40ft · Pallet"
          />
        </div>
      </section>

      {/* ── Section 3: Packaging + availability ── */}
      <section style={{ background: '#F5F5F5', padding: '96px 32px' }} className="sonko-products-section">
        <div
          data-reveal
          style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '24px' }}
          className="sonko-products-grid"
        >
          {/* Left: white panel */}
          <div style={{ background: '#fff', border: '1px solid #E5E5E5', borderRadius: '8px', padding: '40px' }}>
            <Eyebrow>PACKAGING & SHIPPING</Eyebrow>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(30px,3.2vw,48px)',
              lineHeight: 1.07,
              letterSpacing: '-1px',
              color: '#111111',
              marginBottom: '24px',
              marginTop: 0,
            }}>Packaging options</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'Full truckloads (FTL)',
                'Sea containers 20ft & 40ft',
                'Pallet shipments',
                'Custom on request',
                'Brand labels per destination',
                'Documentation & export papers',
              ].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '16px', lineHeight: '25.6px', color: '#202124' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#DE131E', flexShrink: 0 }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: dark panel */}
          <div style={{ background: '#111111', borderRadius: '8px', padding: '40px' }}>
            <h3 style={{
              fontWeight: 500,
              fontSize: '26px',
              lineHeight: 1.2,
              letterSpacing: '-.6px',
              color: '#fff',
              marginBottom: '16px',
              marginTop: 0,
            }}>Availability</h3>
            <p style={{ fontSize: '16px', lineHeight: '25.6px', color: 'rgba(255,255,255,.7)', marginBottom: '28px', marginTop: 0 }}>
              Assortment and availability depend on market conditions. Contact us for current stock and prices.
            </p>
            <Link href={`/${locale}/contact`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '16px 24px',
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
              REQUEST A QUOTE →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
