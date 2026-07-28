import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n/translations';
import warehouseImgSrc from '@assets/sonko_design/uploads/pasted-1785259719044-0.png';

interface MissionSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

export function MissionSection({ locale, t }: MissionSectionProps) {
  return (
    <section className="bg-muted py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
            <img
              src={warehouseImgSrc}
              alt="SONKO Warehouse"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-primary tracking-wider mb-6 block">
                {t.missionEyebrow}
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-6">
                {t.missionHeading}
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.missionText}
            </p>
            
            <Link
              href={`/${locale}/${locale === 'nl' ? 'over-sonko' : 'about'}`}
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              data-testid="link-mission-about"
            >
              {t.missionLink} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
