import { useState } from 'react';
import { Link } from 'wouter';
import { Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/i18n/translations';

interface WhySonkoSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

export function WhySonkoSection({ locale, t }: WhySonkoSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const benefits = [
    { number: '01', title: t.benefit1Title, text: t.benefit1Text },
    { number: '02', title: t.benefit2Title, text: t.benefit2Text },
    { number: '03', title: t.benefit3Title, text: t.benefit3Text },
    { number: '04', title: t.benefit4Title, text: t.benefit4Text },
    { number: '05', title: t.benefit5Title, text: t.benefit5Text },
  ];
  
  return (
    <section className="bg-[#1a1a1a] text-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <span className="text-xs font-bold text-primary tracking-wider">
            {t.whySonkoEyebrow}
          </span>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-8">
              {t.whySonkoHeading}
            </h2>
            <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[#1a1a1a]" data-testid="button-why-sonko">
              <Link href={`/${locale}/${locale === 'nl' ? 'waarom-sonko' : 'why-sonko'}`}>
                {t.whySonkoButton}
              </Link>
            </Button>
          </div>
          
          <div className="space-y-4">
            {benefits.map((benefit, idx) => (
              <div
                key={benefit.number}
                className="border-b border-white/20 pb-4"
                data-testid={`accordion-benefit-${idx}`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex items-start justify-between gap-4 text-left"
                  data-testid={`button-benefit-toggle-${idx}`}
                >
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-sm font-semibold text-primary">{benefit.number}</span>
                      <h3 className="text-lg font-semibold">{benefit.title}</h3>
                    </div>
                    {openIndex === idx && (
                      <p className="text-sm text-gray-300 leading-relaxed mt-3">
                        {benefit.text}
                      </p>
                    )}
                  </div>
                  <div className="text-primary flex-shrink-0 mt-1">
                    {openIndex === idx ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
