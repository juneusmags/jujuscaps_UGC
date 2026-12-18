import { BRAND_PARTNERS } from '../data/portfolioData';

function BrandIcon({ type }) {
  const common = {
    className: 'w-5 h-5 shrink-0',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (type) {
    case 'camera':
      return (
        <svg {...common}>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case 'headphones':
      return (
        <svg {...common}>
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      );
    case 'monitor':
      return (
        <svg {...common}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      );
    case 'watch':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="6" />
          <polyline points="12 10 12 12 13 13" />
          <path d="M16.13 7.66l-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
          <path d="M7.88 16.36l.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
      );
  }
}

export default function PartnershipsSection() {
  return (
    <section id="partnerships" className="py-12 sm:py-16 px-4 sm:px-6 border-t border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 reveal-up">
          {/* <span className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider accent-text block mb-1">
            Brand Partnerships
          </span> */}
          <h2 className="font-display text-2xl sm:text-3xl font-bold display-tight text-main leading-tight">
            Brands
          </h2>
        </div>

        <div className="brand-marquee-wrap py-2 reveal-up" aria-label="Brand partner icons">
          <div className="brand-marquee-track">
            {[...BRAND_PARTNERS, ...BRAND_PARTNERS].map((brand, i) => (
              <div
                key={`${brand.name}-${i}`}
                className="brand-icon-pill"
                aria-hidden={i >= BRAND_PARTNERS.length}
              >
                <BrandIcon type={brand.icon} />
                <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
