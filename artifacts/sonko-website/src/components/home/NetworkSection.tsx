import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n/translations';

interface NetworkSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

export function NetworkSection({ locale, t }: NetworkSectionProps) {
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <span className="text-xs font-bold text-primary tracking-wider">
            {t.networkEyebrow}
          </span>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
              {t.networkHeading}
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.networkText}
            </p>
            
            <ul className="space-y-3">
              {[t.networkBullet1, t.networkBullet2, t.networkBullet3, t.networkBullet4].map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-muted-foreground">{bullet}</span>
                </li>
              ))}
            </ul>
            
            <Link
              href={`/${locale}/${locale === 'nl' ? 'werkwijze' : 'how-we-work'}`}
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              data-testid="link-network-workflow"
            >
              {t.networkLink} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          {/* Abstract Route Map SVG */}
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 400 300" className="w-full max-w-md" data-testid="svg-network-map">
              {/* Amsterdam (center) */}
              <circle cx="200" cy="150" r="8" fill="#E31E24" />
              <text x="200" y="140" fontSize="12" fontWeight="600" textAnchor="middle" fill="#1a1a1a">
                Amsterdam
              </text>
              
              {/* Route lines (dashed) */}
              <line x1="200" y1="150" x2="100" y2="80" stroke="#E31E24" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="200" y1="150" x2="300" y2="80" stroke="#E31E24" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="200" y1="150" x2="80" y2="220" stroke="#E31E24" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="200" y1="150" x2="320" y2="220" stroke="#E31E24" strokeWidth="2" strokeDasharray="5,5" />
              
              {/* Destination dots */}
              <circle cx="100" cy="80" r="4" fill="#4a4a4a" />
              <circle cx="300" cy="80" r="4" fill="#4a4a4a" />
              <circle cx="80" cy="220" r="4" fill="#4a4a4a" />
              <circle cx="320" cy="220" r="4" fill="#4a4a4a" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
