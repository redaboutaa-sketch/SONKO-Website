import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { CtaBand } from '@/components/home/CtaBand';
import colaImg from '@assets/sonko_images/cola.jpg';
import energyImg from '@assets/sonko_images/energy.jpg';
import iceteaImg from '@assets/sonko_images/icetea.jpg';
import waterImg from '@assets/sonko_images/water.jpg';

const categories = [
  {
    img: colaImg,
    alt: 'Pallets of Coca-Cola, Fanta and Sprite — wholesale distribution',
    title: 'Cola & carbonated drinks',
    brands: ['Coca-Cola', 'Fanta', 'Sprite', 'Pepsi', '7UP'],
    testId: 'category-cola',
  },
  {
    img: energyImg,
    alt: 'Monster Energy and Red Bull cases — wholesale stock',
    title: 'Energy drinks',
    brands: ['Red Bull', 'Monster Energy'],
    testId: 'category-energy',
  },
  {
    img: iceteaImg,
    alt: 'Lipton Ice Tea and Schweppes wholesale stock',
    title: 'Ice tea & mixers',
    brands: ['Lipton Ice Tea', 'Schweppes'],
    testId: 'category-icetea',
  },
  {
    img: waterImg,
    alt: 'Evian and Spa mineral water pallets — export ready',
    title: 'Mineral water',
    brands: ['Spa', 'Evian'],
    testId: 'category-water',
  },
];

export default function ProductsEN() {
  const locale = useLocale();
  const t = useTranslations(locale);

  return (
    <>
      <SEO
        title="Products"
        description="SONKO trades internationally in A-brand soft drinks and mineral water. Our assortment includes the most requested brands for wholesale and distribution."
        locale={locale}
      />

      {/* Page Hero */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-primary tracking-wider mb-4 block">
              ASSORTMENT
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t.productsHeroHeading}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.productsIntro}
            </p>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-10">{t.productsBrandsHeading}</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.testId}
                className="bg-white rounded-md border border-border overflow-hidden group"
                data-testid={cat.testId}
              >
                {/* Image — 4:3 */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-3">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.brands.map((brand) => (
                      <span
                        key={brand}
                        className="px-3 py-1 text-xs font-semibold bg-muted text-foreground rounded-full"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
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
