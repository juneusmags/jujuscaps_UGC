import { useRef, useState } from 'react';
import { VIDEO_GALLERY } from '../data/portfolioData';

const VIDEO_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'tech', label: 'Tech & Gear' },
  { key: 'apps', label: 'Apps & SaaS' },
  { key: 'lifestyle', label: 'Lifestyle' },
];

export default function VideosSection() {
  const [filter, setFilter] = useState('all');
  const [playingTitle, setPlayingTitle] = useState(null);
  const videoRefs = useRef({});

  const filteredVideos =
    filter === 'all' ? VIDEO_GALLERY : VIDEO_GALLERY.filter((v) => v.category === filter);

  const handleTogglePlay = (vid) => {
    if (!vid.src) return;

    const currentEl = videoRefs.current[vid.title];
    if (!currentEl) return;

    // Pause any other playing video
    Object.entries(videoRefs.current).forEach(([title, el]) => {
      if (title !== vid.title && el && !el.paused) {
        el.pause();
      }
    });

    if (currentEl.paused) {
      currentEl.play().catch(() => {});
      setPlayingTitle(vid.title);
    } else {
      currentEl.pause();
      setPlayingTitle(null);
    }
  };

  return (
    <section id="videos" className="py-12 sm:py-16 px-4 sm:px-6 border-t border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 reveal-up">
          <div>
            {/* <span className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider accent-text block mb-1">
              UGC Videos &amp; Short-Form Reels
            </span> */}
            <h2 className="font-display text-2xl sm:text-4xl font-bold display-tight text-main leading-tight">
              UGC Videos
            </h2>
          </div>

          {/* <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bento-card self-start md:self-auto">
            {VIDEO_FILTERS.map((f) => (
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
          </div> */}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 reveal-up">
          {filteredVideos.map((vid) => {
            const isPlaying = playingTitle === vid.title;

            return (
              <div
                key={vid.title}
                className="group bento-card overflow-hidden flex flex-col"
              >
                <div
                  onClick={() => !isPlaying && handleTogglePlay(vid)}
                  className="relative aspect-[9/16] overflow-hidden bg-black cursor-pointer"
                >
                  {vid.src ? (
                    <video
                      ref={(el) => { videoRefs.current[vid.title] = el; }}
                      src={`${vid.src}#t=0.1`}
                      poster={vid.poster || vid.thumb}
                      controls={isPlaying}
                      playsInline
                      preload="metadata"
                      onPlay={() => setPlayingTitle(vid.title)}
                      onPause={() => {
                        if (playingTitle === vid.title) setPlayingTitle(null);
                      }}
                      onEnded={() => setPlayingTitle(null)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={vid.thumb}
                      alt={vid.title}
                      onError={(e) => { e.currentTarget.src = vid.fallback; }}
                      className="w-full h-full object-cover"
                    />
                  )}

                  {!isPlaying && (
                    <>
                      {/* <span className="font-mono-spec absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#141824]/85 backdrop-blur-md text-[10px] font-medium text-white pointer-events-none">
                        {vid.badge}
                      </span> */}
                      <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors pointer-events-none">
                        <span className="w-10 h-10 rounded-full bg-[#4F46E5]/90 text-white flex items-center justify-center text-xs shadow-lg group-hover:scale-110 transition-transform">
                          ▶
                        </span>
                      </span>
                    </>
                  )}
                </div>

                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-bold text-main leading-snug">{vid.title}</h3>
                    <p className="text-[11px] text-muted mt-0.5">{vid.label}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTogglePlay(vid)}
                    className="text-xs font-semibold accent-text cursor-pointer"
                    aria-label={isPlaying ? `Pause ${vid.title}` : `Play ${vid.title}`}
                  >
                    {isPlaying ? '❚❚' : '▶'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}