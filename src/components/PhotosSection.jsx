import { useState } from 'react';
import { PHOTO_GALLERY } from '../data/portfolioData';

const PHOTO_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'tech', label: 'Tech & Gear' },
  { key: 'studio', label: 'Studio Lighting' },
  { key: 'lifestyle', label: 'Lifestyle' },
];

export default function PhotosSection() {
  const [filter, setFilter] = useState('all');

  const filteredPhotos =
    filter === 'all' ? PHOTO_GALLERY : PHOTO_GALLERY.filter((p) => p.category === filter);

  return (
    <section id="photos" className="py-12 sm:py-16 px-4 sm:px-6 border-t border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 reveal-up">
          <div>
            <span className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider accent-text block mb-1">
              UGC Photos &amp; Product Stills
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold display-tight text-main leading-tight">
              Studio-lit product visuals.
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bento-card self-start md:self-auto">
            {PHOTO_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`text-xs font-semibold px-3.5 py-1 rounded-full transition-all cursor-pointer ${
                  filter === f.key ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 reveal-up">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.title}
              className="group bento-card overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-black/5">
                <img
                  src={photo.thumb}
                  alt={photo.title}
                  onError={(e) => { e.currentTarget.src = photo.fallback; }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* <span className="font-mono-spec absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#141824]/85 backdrop-blur-md text-[10px] font-medium text-white">
                  {photo.badge}
                </span> */}
              </div>
              <div className="p-4">
                <h3 className="font-display text-sm font-bold text-main leading-snug">{photo.title}</h3>
                <p className="text-[11px] text-muted mt-0.5">{photo.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}