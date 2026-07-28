import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { Hero } from '@/components/home/Hero';
import { AboutStrip } from '@/components/home/AboutStrip';
import { AssortmentSection } from '@/components/home/AssortmentSection';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { WhySonkoSection } from '@/components/home/WhySonkoSection';
import { NetworkSection } from '@/components/home/NetworkSection';
import { HowWeWorkSection } from '@/components/home/HowWeWorkSection';
import { BuyersSection } from '@/components/home/BuyersSection';
import { MissionSection } from '@/components/home/MissionSection';
import { CtaBand } from '@/components/home/CtaBand';

export default function HomeEN() {
  const locale = useLocale();
  const t = useTranslations(locale);

  return (
    <>
      <SEO
        title="Your international partner in A-brand soft drinks"
        description="SONKO supplies A-brand soft drinks to professional parties worldwide. From full truckloads to sea containers — reliable supply with competitive wholesale prices."
        locale={locale}
      />

      <Hero locale={locale} t={t} />
      <AboutStrip t={t} />
      <AssortmentSection locale={locale} t={t} />
      <ServicesGrid t={t} />
      <WhySonkoSection locale={locale} t={t} />
      <NetworkSection locale={locale} t={t} />
      <HowWeWorkSection locale={locale} t={t} />
      <BuyersSection locale={locale} t={t} />
      <MissionSection locale={locale} t={t} />
      <CtaBand locale={locale} t={t} />
    </>
  );
}
