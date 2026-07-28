import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { BenefitCard } from '@/components/common/BenefitCard';
import { CtaBand } from '@/components/home/CtaBand';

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
        title="Waarom SONKO"
        description="SONKO combineert internationaal netwerk met logistieke expertise en persoonlijke service. Dit maakt ons de ideale handelspartner."
        locale={locale}
      />
      
      {/* Hero */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t.whySonkoHeroHeading}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.whySonkoIntro}
            </p>
          </div>
        </div>
      </section>
      
      {/* Benefits */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit) => (
              <BenefitCard
                key={benefit.number}
                number={benefit.number}
                title={benefit.title}
                description={benefit.text}
              />
            ))}
          </div>
        </div>
      </section>
      
      <CtaBand locale={locale} t={t} />
    </>
  );
}
