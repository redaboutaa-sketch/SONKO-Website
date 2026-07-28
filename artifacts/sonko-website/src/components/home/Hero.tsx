import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/i18n/translations';
import heroImgSrc from '@assets/sonko_design/uploads/pasted-1785259680386-0.png';

interface HeroProps {
  locale: Locale;
  t: Record<string, string>;
}

export function Hero({ locale, t }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-xs font-bold text-primary tracking-wider">
                  {t.heroEyebrow}
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                {t.heroHeading}
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                {t.heroSubtext}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" data-testid="button-hero-request-quote">
                <Link href={`/${locale}/contact`}>
                  {t.requestQuote} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" data-testid="button-hero-discover">
                <Link href={`/${locale}/${locale === 'nl' ? 'over-sonko' : 'about'}`}>
                  {t.discoverSonko}
                </Link>
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2 pt-4">
              {[t.heroTag1, t.heroTag2, t.heroTag3, t.heroTag4].map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 text-xs font-medium bg-muted text-foreground rounded-full"
                  data-testid={`tag-hero-${idx}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          {/* Right Column */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
              <img
                src={heroImgSrc}
                alt="SONKO Logistics"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute bottom-6 left-6 bg-white p-6 rounded-md shadow-lg border border-border max-w-xs">
              <div className="text-xs font-bold text-primary mb-2">{t.heroCardLabel}</div>
              <p className="text-sm font-medium text-foreground">{t.heroCardText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
