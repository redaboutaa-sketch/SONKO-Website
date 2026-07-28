import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { ProcessStep } from '@/components/common/ProcessStep';
import { NetworkSection } from '@/components/home/NetworkSection';
import { CtaBand } from '@/components/home/CtaBand';

export default function HowWeWorkEN() {
  const locale = useLocale();
  const t = useTranslations(locale);
  
  const steps = [
    { number: '1', title: t.step1Title, text: t.step1Text },
    { number: '2', title: t.step2Title, text: t.step2Text },
    { number: '3', title: t.step3Title, text: t.step3Text },
    { number: '4', title: t.step4Title, text: t.step4Text },
  ];
  
  return (
    <>
      <SEO
        title="How We Work"
        description="From request to delivery — transparent, efficient and reliable. Discover how SONKO works."
        locale={locale}
      />
      
      {/* Hero */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t.howWeWorkHeroHeading}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.howWeWorkIntro}
            </p>
          </div>
        </div>
      </section>
      
      {/* Process Steps */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl space-y-12">
            {steps.map((step) => (
              <ProcessStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.text}
              />
            ))}
          </div>
        </div>
      </section>
      
      <NetworkSection locale={locale} t={t} />
      <CtaBand locale={locale} t={t} />
    </>
  );
}
