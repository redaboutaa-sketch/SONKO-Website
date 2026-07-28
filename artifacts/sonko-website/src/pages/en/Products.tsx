import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { CtaBand } from '@/components/home/CtaBand';

export default function ProductsEN() {
  const locale = useLocale();
  const t = useTranslations(locale);
  
  const brands = [
    'Coca-Cola', 'Fanta', 'Sprite', 'Pepsi', '7UP',
    'Lipton Ice Tea', 'Schweppes', 'Red Bull', 'Monster Energy',
    'Spa', 'Evian'
  ];
  
  return (
    <>
      <SEO
        title="Products"
        description="SONKO trades internationally in A-brand soft drinks and mineral water. Our assortment includes the most requested brands for wholesale and distribution."
        locale={locale}
      />
      
      {/* Hero */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t.productsHeroHeading}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.productsIntro}
            </p>
          </div>
        </div>
      </section>
      
      {/* Brands */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">{t.productsBrandsHeading}</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {brands.map((brand, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-md border border-border text-center font-semibold hover:border-primary transition-colors"
                data-testid={`brand-${idx}`}
              >
                {brand}
              </div>
            ))}
          </div>
          
          <div className="mt-12 space-y-4 text-sm text-muted-foreground max-w-3xl">
            <p>{t.productsDisclaimer}</p>
            <p>{t.productsAvailability}</p>
          </div>
        </div>
      </section>
      
      <CtaBand locale={locale} t={t} />
    </>
  );
}
