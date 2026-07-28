import { ServiceCard } from '@/components/common/ServiceCard';

interface ServicesGridProps {
  t: Record<string, string>;
}

export function ServicesGrid({ t }: ServicesGridProps) {
  const services = [
    { number: '01', title: t.service1Title, text: t.service1Text },
    { number: '02', title: t.service2Title, text: t.service2Text, highlighted: true },
    { number: '03', title: t.service3Title, text: t.service3Text },
    { number: '04', title: t.service4Title, text: t.service4Text },
    { number: '05', title: t.service5Title, text: t.service5Text },
    { number: '06', title: t.service6Title, text: t.service6Text },
  ];
  
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <span className="text-xs font-bold text-primary tracking-wider mb-6 block">
            {t.servicesEyebrow}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight max-w-3xl">
            {t.servicesHeading}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.number}
              number={service.number}
              title={service.title}
              description={service.text}
              highlighted={service.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
