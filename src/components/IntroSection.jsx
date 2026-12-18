export default function IntroSection() {
  return (
    <section id="intro" className="pt-[76px] pb-[40px] px-4 sm:px-6 text-center min-h-screen flex flex-col justify-center">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bento-subcard mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--btn-primary-bg)]" />
          <span className="font-mono-spec text-[11px] font-medium tracking-wider uppercase text-muted">
            UGC CREATOR • PHOTOGRAPHER • VIDEOGRAPHER
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-[62px] font-extrabold display-tight leading-[1.08] hero-gradient-text mb-4">
          Welcome to my UGC content portfolio!
        </h1>

        <p className="text-base sm:text-lg text-muted font-normal max-w-2xl mx-auto leading-relaxed mb-6">
          Cinematic content that takes a real world problem and presents a solution
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" className="btn-primary text-xs sm:text-sm px-6 py-3 rounded-full active:scale-95">
            Work With Me
          </a>
          <a href="#videos" className="btn-secondary text-xs sm:text-sm px-6 py-3 rounded-full active:scale-95">
            Watch Reels
          </a>
        </div>

        {/* <div className="mt-8 pt-6 border-t border-[var(--border-hairline)]">
          <p className="font-mono-spec text-[11px] sm:text-xs font-medium tracking-wide text-muted">
            Photo &amp; Video Since 2018 <span className="accent-text mx-1.5">•</span> DaVinci Resolve Color{' '}
            <span className="accent-text mx-1.5">•</span> Apple Certified Tech{' '}
            <span className="accent-text mx-1.5">•</span> DMV &amp; Remote
          </p>
        </div> */}
      </div>
    </section>
  );
}
