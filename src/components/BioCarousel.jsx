import { useEffect, useRef, useState } from 'react';
import { BIO_CHAPTERS } from '../data/portfolioData';

const lerp = (start, end, amt) => start + (end - start) * amt;

export default function BioCarousel() {
  const bioRef = useRef(null);
  const rigRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);

/////////////////SWIPE FEATURES
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const minSwipeDistance = 45;

  const handleTouchStart = (e) => {
    touchEndX.current = 0;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;

    if (distance > minSwipeDistance) {
      // Swiped left -> next slide
      setActiveChapter((prev) => Math.min(prev + 1, BIO_CHAPTERS.length - 1));
    } else if (distance < -minSwipeDistance) {
      // Swiped right -> previous slide
      setActiveChapter((prev) => Math.max(prev - 1, 0));
    }
  };
/////////////////////////////// SWIPE FEATURES END
  useEffect(() => {
    let rafId;
    let curX = 0, tgtX = 0;
    let curY = 0, tgtY = 0;
    let curRotY = 0, tgtRotY = 0;
    let curRotX = 0, tgtRotX = 0;
    let curScale = 1, tgtScale = 1;
    let lastChapter = -1;

    const animate = () => {
      const wrapper = bioRef.current;
      if (wrapper && window.innerWidth >= 768) {
        const rect = wrapper.getBoundingClientRect();
        const scrollDistance = rect.height - window.innerHeight;
        if (scrollDistance > 0) {
          const progress = Math.max(0, Math.min(1, -rect.top / scrollDistance));

          let chapter = 0;
          if (progress < 0.2) chapter = 0;
          else if (progress < 0.4) chapter = 1;
          else if (progress < 0.6) chapter = 2;
          else if (progress < 0.8) chapter = 3;
          else chapter = 4;

          if (chapter !== lastChapter) {
            lastChapter = chapter;
            setActiveChapter(chapter);
          }

          const sideOffset = window.innerWidth >= 1150 ? 220 : 165;

          if (progress < 0.2) {
            tgtX = sideOffset; tgtY = 12; tgtRotY = -8; tgtRotX = 1.5; tgtScale = 0.96;
          } else if (progress < 0.4) {
            const t = Math.min(1, (progress - 0.2) / 0.12);
            const ease = t * t * (3 - 2 * t);
            tgtX = lerp(sideOffset, -sideOffset, ease);
            tgtY = 12; tgtRotY = lerp(-8, 10, ease); tgtRotX = -1.5; tgtScale = 0.96;
          } else if (progress < 0.6) {
            const t = Math.min(1, (progress - 0.4) / 0.12);
            const ease = t * t * (3 - 2 * t);
            tgtX = lerp(-sideOffset, sideOffset, ease);
            tgtY = 12; tgtRotY = lerp(10, -8, ease); tgtRotX = 1.5; tgtScale = 0.96;
          } else if (progress < 0.8) {
            const t = Math.min(1, (progress - 0.6) / 0.12);
            const ease = t * t * (3 - 2 * t);
            tgtX = lerp(sideOffset, -sideOffset, ease);
            tgtY = 12; tgtRotY = lerp(-8, 10, ease); tgtRotX = -1.5; tgtScale = 0.96;
          } else {
            const t = Math.min(1, (progress - 0.8) / 0.12);
            const ease = t * t * (3 - 2 * t);
            tgtX = lerp(-sideOffset, sideOffset, ease);
            tgtY = 12; tgtRotY = lerp(10, -8, ease); tgtRotX = 1.5; tgtScale = 0.96;
          }

          curX = lerp(curX, tgtX, 0.12);
          curY = lerp(curY, tgtY, 0.12);
          curRotY = lerp(curRotY, tgtRotY, 0.12);
          curRotX = lerp(curRotX, tgtRotX, 0.12);
          curScale = lerp(curScale, tgtScale, 0.12);

          if (rigRef.current) {
            rigRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0px) rotateY(${curRotY.toFixed(2)}deg) rotateX(${curRotX.toFixed(2)}deg) scale(${curScale.toFixed(4)})`;
          }
        }
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const scrollToChapter = (index) => {
    const wrapper = bioRef.current;
    if (!wrapper) return;
    const scrollDistance = wrapper.offsetHeight - window.innerHeight;
    const targets = [0.08, 0.3, 0.5, 0.7, 0.92];
    window.scrollTo({
      top: wrapper.offsetTop + scrollDistance * targets[index],
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="bio"
      ref={bioRef}
      className="continuity-wrapper border-t border-[var(--border-hairline)]"
      aria-label="Biography and Featured Work Showcase"
    >
      <div className="continuity-sticky">
        <div className="relative w-full max-w-6xl mx-auto h-full px-4 sm:px-8 flex flex-col md:flex-row items-center justify-center">
          {/* Mobile Header & Pills */}
          <div className="md:hidden text-center mb-4">
            {/* <span className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider accent-text block mb-1">
              Biography &amp; Showcase
            </span> */}
            <h2 className="font-display text-xl font-bold display-tight text-main mb-2.5">Meet Juneus</h2>
            <div className="inline-flex flex-wrap justify-center gap-1.5 p-1 rounded-full bento-card">
              {BIO_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapter(ch.id)}
                  className={`text-[11px] px-3 py-1 rounded-full ${
                    activeChapter === ch.id ? 'btn-primary font-semibold' : 'btn-secondary font-medium'
                  }`}
                >
                  {ch.pill}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Progress Pills */}
          <div className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 z-40 items-center gap-1.5 px-2 py-1.5 rounded-full bento-card">
            {BIO_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToChapter(ch.id)}
                className={`text-[11px] px-3 py-1 rounded-full transition-all cursor-pointer ${
                  activeChapter === ch.id ? 'btn-primary font-semibold' : 'btn-secondary font-medium'
                }`}
              >
                {ch.pill}
              </button>
            ))}
          </div>

          {/* Chapter Copy Blocks */}
          {BIO_CHAPTERS.map((ch) => (
            <div
              key={ch.id}
              className={`chapter-copy ${activeChapter === ch.id ? 'active' : 'hidden md:block'} ${
                ch.side === 'left' ? 'md:left-6 lg:left-10' : 'md:right-6 lg:right-10'
              } md:top-1/2 md:-translate-y-1/2 md:w-[300px] lg:w-[360px] z-10 mb-4 md:mb-0 text-center md:text-left`}
            >
              <div className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider accent-text mb-1.5">
                {ch.eyebrow}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold display-tight text-main leading-tight mb-2.5">
                {ch.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed mb-3">{ch.body}</p>
              
            </div>
          ))}

          {/* Titanium iPhone Pro Hardware */}
          <div ref={rigRef} className="iphone-3d-rig touch-pan-y" onTouchStart={handleTouchStart}
  onTouchMove={handleTouchMove}
  onTouchEnd={handleTouchEnd}>
            <div className={`titanium-chassis ${reelPlaying ? '' : 'is-paused'}`}>
              <span className="hw-btn hw-action" aria-hidden="true" />
              <span className="hw-btn hw-vol-up" aria-hidden="true" />
              <span className="hw-btn hw-vol-dn" aria-hidden="true" />
              <span className="hw-btn hw-power" aria-hidden="true" />

              <div className="oled-bezel">
                

                <div className="oled-screen">
                  <div className="screen-glare" />

                  

                  {BIO_CHAPTERS.map((ch) => (
                    <div
                      key={ch.id}
                      className={`absolute inset-0 transition-opacity duration-300 ${
                        activeChapter === ch.id ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      {ch.screen.type === 'video' ? (
                        <video
                          src={ch.screen.src}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={ch.screen.src}
                          alt={ch.screen.alt}
                          onError={(e) => { e.currentTarget.src = ch.screen.fallback; }}
                          className="ken-burns-bg absolute inset-0 w-full h-full object-cover"
                        />
                      )}
                     

                      <div className="relative z-20 h-full pt-16 pb-5 px-4 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          
                        </div>

                        <div className="space-y-2">
                         
                          <div className="font-mono-spec flex items-center justify-between text-[10px] text-white/75 px-1">
                            
                            
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
