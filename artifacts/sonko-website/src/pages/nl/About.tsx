import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { CtaBand } from '@/components/home/CtaBand';

export default function AboutNL() {
  const locale = useLocale();
  const t = useTranslations(locale);
  
  const customerTypes = [
    t.aboutCustomerType1,
    t.aboutCustomerType2,
    t.aboutCustomerType3,
    t.aboutCustomerType4,
    t.aboutCustomerType5,
  ];
  
  return (
    <>
      <SEO
        title="Over SONKO"
        description="SONKO is een internationale groothandel in A-merk soft drinks, gevestigd in Amsterdam. Wij bedienen professionele partijen wereldwijd."
        locale={locale}
      />
      
      {/* Hero */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t.aboutHeroHeading}</h1>
          </div>
        </div>
      </section>
      
      {/* Who we are */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-6">{t.aboutWhoHeading}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {t.aboutWhoText}
            </p>
            <div className="bg-white border-l-4 border-primary p-6 rounded-md">
              <p className="font-semibold">{t.aboutB2BNote}</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Customers */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-8">{t.aboutCustomersHeading}</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {customerTypes.map((type, idx) => (
                <div
                  key={idx}
                  className="p-6 border border-border rounded-md hover:border-primary transition-colors"
                  data-testid={`customer-type-${idx}`}
                >
                  <h3 className="font-semibold">{type}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Mission */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-6">{t.missionHeading}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.missionText}
            </p>
          </div>
        </div>
      </section>
      
      <CtaBand locale={locale} t={t} />
    </>
  );
}
