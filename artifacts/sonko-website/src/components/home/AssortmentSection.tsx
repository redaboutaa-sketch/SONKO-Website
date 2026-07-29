import { useState } from 'react';
import { Link } from 'wouter';
import type { Locale } from '@/i18n/translations';
import { trackEvent } from '@/lib/analytics';
import colaImg from '@assets/sonko_images/cola.jpg';
import energyImg from '@assets/sonko_images/energy.jpg';
import iceteaImg from '@assets/sonko_images/icetea.jpg';
import waterImg from '@assets/sonko_images/water.jpg';

interface AssortmentSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

interface CategoryCardProps {
  image: string;
  title: string;
  brands: string;
  label: string;
  href: string;
  ariaLabel: string;
  categorySlug: string;
  locale: Locale;
}

function CategoryCard({ image, title, brands, label, href, ariaLabel, categorySlug, locale }: CategoryCardProps) {
  const [hovered, setHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: '1px solid #E5E5E5',
        borderRadius: '8px',
        overflow: 'hidden',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? '0 18px 40px rgba(17,17,17,.09)' : 'none',
        transition: 'transform .2s cubic-bezier(.16,1,.3,1), box-shadow .2s ease',
      }}
    >
      {/* Image */}
      <div style={{ aspectRatio: '4/3', background: '#F5F5F5', overflow: 'hidden' }}>
        <img
          src={image}
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Body */}
      <div style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        flex: 1,
      }}>
        <div style={{
          fontWeight: 500,
          fontSize: '20px',
          lineHeight: 1.25,
          letterSpacing: '-.4px',
          color: '#111111',
        }}>
          {title}
        </div>
        <div style={{ fontSize: '14px', lineHeight: '22.4px', color: '#5A5A5A' }}>
          {brands}
        </div>

        {/* CTA link — line + label */}
        <a
          href={href}
          aria-label={ariaLabel}
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          onClick={() => trackEvent('product_category_click', {
            category: categorySlug,
            language: locale,
            source: 'homepage_assortment',
          })}
          style={{
            marginTop: 'auto',
            paddingTop: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            cursor: 'pointer',
            minHeight: '44px',
          }}
        >
          <div style={{
            width: ctaHovered ? '28px' : '18px',
            height: '1px',
            background: '#DE131E',
            flexShrink: 0,
            transition: 'width .2s ease',
          }} />
          <span style={{
            fontSize: '12.8px',
            fontWeight: 550,
            letterSpacing: '1.1px',
            textTransform: 'uppercase',
            color: '#DE131E',
          }}>
            {label}
          </span>
        </a>
      </div>
    </div>
  );
}

export function AssortmentSection({ locale, t }: AssortmentSectionProps) {
  const productsPath = locale === 'nl' ? '/nl/producten' : '/en/products';
  const [btnHovered, setBtnHovered] = useState(false);

  const label = locale === 'nl' ? 'Meer info' : 'More info';
  const disclaimer = locale === 'nl'
    ? 'Handelsmerken zijn eigendom van de respectieve eigenaren. SONKO is een onafhankelijke groothandel.'
    : 'Trademarks belong to their respective owners. SONKO is an independent wholesaler and not affiliated with these brand owners.';

  const categories = [
    {
      image: colaImg,
      title: 'Cola',
      brands: 'Coca-Cola, Fanta, Sprite',
      slug: 'cola',
      ariaLabel: locale === 'nl'
        ? 'Meer informatie over cola producten'
        : 'More information about cola products',
    },
    {
      image: energyImg,
      title: 'Energy',
      brands: 'Red Bull, Monster, Burn',
      slug: 'energy',
      ariaLabel: locale === 'nl'
        ? 'Meer informatie over energiedranken'
        : 'More information about energy drinks',
    },
    {
      image: iceteaImg,
      title: 'Ice Tea',
      brands: 'Lipton, Fuze Tea',
      slug: 'ice-tea',
      ariaLabel: locale === 'nl'
        ? 'Meer informatie over ice tea producten'
        : 'More information about ice tea products',
    },
    {
      image: waterImg,
      title: 'Water',
      brands: 'Evian, Volvic, Spa',
      slug: 'water',
      ariaLabel: locale === 'nl'
        ? 'Meer informatie over mineraalwater'
        : 'More information about mineral water',
    },
  ];

  return (
    <section style={{ background: '#F5F5F5', borderBottom: '1px solid #E5E5E5', padding: '112px 32px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header row */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '32px',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '48px',
        }}>
          <div style={{ maxWidth: '640px' }}>
            <div style={{
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#DE131E',
              marginBottom: '20px',
            }}>
              {locale === 'nl' ? 'ASSORTIMENT' : 'ASSORTMENT'}
            </div>
            <h2 style={{
              fontWeight: 600,
              fontSize: 'clamp(34px,3.6vw,56px)',
              lineHeight: 1.06,
              letterSpacing: '-1.2px',
              color: '#111111',
              marginBottom: '16px',
            }}>
              {locale === 'nl' ? 'A-merken voor professionele partijen' : 'A-brands for professional buyers'}
            </h2>
            <p style={{ fontSize: '16px', lineHeight: '25.6px', color: '#202124', maxWidth: '56ch' }}>
              {locale === 'nl'
                ? 'SONKO handelt in de meest gevraagde soft drink merken voor groothandel en distributie.'
                : 'SONKO trades in the most requested soft drink brands for wholesale and distribution.'}
            </p>
          </div>

          <Link
            href={productsPath}
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '16px 24px',
              border: `1px solid ${btnHovered ? '#111111' : '#E5E5E5'}`,
              background: '#fff',
              color: '#111111',
              borderRadius: '4px',
              fontWeight: 500,
              fontSize: '14px',
              letterSpacing: '.6px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'border-color .15s ease',
              whiteSpace: 'nowrap',
            }}
          >
            {label} →
          </Link>
        </div>

        {/* Grid */}
        <div data-reveal className="home-assortment-grid">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.title}
              image={cat.image}
              title={cat.title}
              brands={cat.brands}
              label={label}
              href={`${productsPath}#${cat.slug}`}
              ariaLabel={cat.ariaLabel}
              categorySlug={cat.slug}
              locale={locale}
            />
          ))}
        </div>

        {/* Disclaimer */}
        <p style={{
          fontSize: '14px',
          color: '#898989',
          margin: '24px 0 0',
          maxWidth: '80ch',
          lineHeight: '22.4px',
        }}>
          {disclaimer}
        </p>
      </div>
    </section>
  );
}
