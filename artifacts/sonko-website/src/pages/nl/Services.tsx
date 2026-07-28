import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { ServiceCard } from '@/components/common/ServiceCard';
import { CtaBand } from '@/components/home/CtaBand';
import truckImg from '@assets/sonko_images/truck.jpg';

export default function ServicesNL() {
  const locale = useLocale();
  const t = useTranslations(locale);

  const services = [
    { number: '01', title: t.service1Title, text: t.service1Text },
    { number: '02', title: t.service2Title, text: t.service2Text },
    { number: '03', title: t.service3Title, text: t.service3Text },
    { number: '04', title: t.service4Title, text: t.service4Text },
    { number: '05', title: t.service5Title, text: t.service5Text },
    { number: '06', title: t.service6Title, text: t.service6Text },
  ];

  return (
    <>
      <SEO
        title="Diensten"
        description="SONKO biedt een volledig pakket aan handelsdiensten voor professionele partijen — van complete vrachtwagens tot maatwerkbestellingen."
        locale={locale}
      />

      {/* Hero — full-width image banner */}
      <section className="relative bg-foreground overflow-hidden">
        <img
          src={truckImg}
          alt="SONKO internationale vrachtlogistiek — vrachtwagen beladen met drankenpallets"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative container mx-auto px-4 py-24 lg:py-36">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-primary tracking-wider mb-4 block">
              ONZE DIENSTEN
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
              {t.servicesHeroHeading}
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              {t.servicesIntro}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.number}
                number={service.number}
                title={service.title}
                description={service.text}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
