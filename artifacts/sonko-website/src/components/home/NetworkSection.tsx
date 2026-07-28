import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n/translations';

interface NetworkSectionProps {
  locale: Locale;
  t: Record<string, string>;
}

// Hub + destination city positions (viewBox 520 × 300)
// Roughly geo-correct: W-Europe left, E-Europe/Middle-East right, N-Africa bottom
const HUB = { cx: 200, cy: 98 };

const CITIES = [
  { cx: 133, cy: 108, label: 'London',     anchor: 'middle', dx:  0, dy: -8  },
  { cx: 223, cy:  72, label: 'Hamburg',    anchor: 'start',  dx:  7, dy:  4  },
  { cx: 158, cy: 128, label: 'Paris',      anchor: 'middle', dx:  0, dy: -8  },
  { cx: 272, cy:  84, label: 'Warsaw',     anchor: 'middle', dx:  0, dy: -8  },
  { cx: 213, cy: 152, label: 'Milan',      anchor: 'start',  dx:  7, dy:  4  },
  { cx: 328, cy: 158, label: 'Istanbul',   anchor: 'start',  dx:  7, dy:  4  },
  { cx: 106, cy: 216, label: 'Casablanca', anchor: 'middle', dx:  0, dy: 14  },
  { cx: 222, cy: 218, label: 'Tunis',      anchor: 'middle', dx:  0, dy: 14  },
  { cx: 328, cy: 228, label: 'Cairo',      anchor: 'middle', dx:  0, dy: 14  },
  { cx: 438, cy: 218, label: 'Dubai',      anchor: 'middle', dx:  0, dy: 14  },
];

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
          {/* Text column */}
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

          {/* Map card */}
          <div
            className="rounded-md overflow-hidden"
            style={{ background: '#0f0f0f', border: '1px solid #2a2a2a' }}
          >
            {/* Card header */}
            <div
              className="flex items-center gap-2.5 px-5 py-3"
              style={{ borderBottom: '1px solid #1e1e1e' }}
            >
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: '#666' }}
              >
                SONKO Network
              </span>
              <span className="ml-auto text-xs" style={{ color: '#444' }}>
                AMS → EU · MENA
              </span>
            </div>

            {/* SVG map */}
            <svg
              viewBox="0 0 520 268"
              className="w-full block"
              data-testid="svg-network-map"
            >
              <defs>
                <style>{`
                  @keyframes sonko-flow {
                    from { stroke-dashoffset: 24; }
                    to   { stroke-dashoffset: 0; }
                  }
                  @keyframes sonko-pulse {
                    0%   { transform: scale(1);   opacity: 0.55; }
                    100% { transform: scale(3.2); opacity: 0; }
                  }
                  .sn-route {
                    stroke-dasharray: 6 4;
                    animation: sonko-flow 1.4s linear infinite;
                  }
                  .sn-pulse {
                    transform-origin: ${HUB.cx}px ${HUB.cy}px;
                    animation: sonko-pulse 2.2s ease-out infinite;
                  }
                `}</style>

                {/* Dot grid */}
                <pattern id="sn-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="0.8" fill="#222" />
                </pattern>

                {/* Glow filter for hub */}
                <filter id="sn-glow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Background dot grid */}
              <rect width="520" height="268" fill="url(#sn-dots)" />

              {/* Subtle region label — Europe */}
              <text x="190" y="248" fontSize="8" fill="#2a2a2a" fontWeight="600" letterSpacing="3" textAnchor="middle">
                EUROPE
              </text>
              <text x="220" y="258" fontSize="8" fill="#2a2a2a" fontWeight="600" letterSpacing="3" textAnchor="middle">
                NORTH AFRICA · MIDDLE EAST
              </text>

              {/* Separator line between zones */}
              <line x1="30" y1="185" x2="490" y2="185" stroke="#1e1e1e" strokeWidth="1" strokeDasharray="3 5" />

              {/* Route lines */}
              {CITIES.map((city) => (
                <line
                  key={city.label}
                  className="sn-route"
                  x1={HUB.cx}
                  y1={HUB.cy}
                  x2={city.cx}
                  y2={city.cy}
                  stroke="#E31E24"
                  strokeWidth="1.2"
                  opacity="0.75"
                />
              ))}

              {/* Destination city dots + labels */}
              {CITIES.map((city) => (
                <g key={city.label}>
                  {/* Dot */}
                  <circle cx={city.cx} cy={city.cy} r="3.5" fill="#ffffff" opacity="0.9" />
                  {/* Label */}
                  <text
                    x={city.cx + city.dx}
                    y={city.cy + city.dy}
                    fontSize="8.5"
                    fontWeight="500"
                    fill="#888888"
                    textAnchor={city.anchor as 'middle' | 'start' | 'end'}
                    letterSpacing="0.3"
                  >
                    {city.label}
                  </text>
                </g>
              ))}

              {/* Amsterdam — pulse ring */}
              <circle
                className="sn-pulse"
                cx={HUB.cx}
                cy={HUB.cy}
                r="7"
                fill="none"
                stroke="#E31E24"
                strokeWidth="1.5"
              />

              {/* Amsterdam — hub dot with glow */}
              <circle
                cx={HUB.cx}
                cy={HUB.cy}
                r="7"
                fill="#E31E24"
                filter="url(#sn-glow)"
              />
              <circle cx={HUB.cx} cy={HUB.cy} r="3" fill="#ffffff" />

              {/* Amsterdam label */}
              <text
                x={HUB.cx}
                y={HUB.cy - 13}
                fontSize="10"
                fontWeight="700"
                fill="#ffffff"
                textAnchor="middle"
                letterSpacing="0.5"
              >
                Amsterdam
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
