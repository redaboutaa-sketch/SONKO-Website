import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/i18n/translations';

interface CtaBandProps {
  locale: Locale;
  t: Record<string, string>;
}

export function CtaBand({ locale, t }: CtaBandProps) {
  return (
    <section className="bg-primary text-white py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
            {t.ctaBandHeading}
          </h2>
          
          <p className="text-lg opacity-90">
            {t.ctaBandText}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
              data-testid="button-cta-request-quote"
            >
              <Link href={`/${locale}/contact`}>
                {t.ctaBandButton1} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="text-white hover:bg-white/10"
              data-testid="button-cta-contact"
            >
              <Link href={`/${locale}/contact`}>
                {t.ctaBandButton2}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
