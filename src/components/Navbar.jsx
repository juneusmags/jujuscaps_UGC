export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="apple-navbar fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
        <a href="#intro" className="flex items-center gap-2 shrink-0 focus:outline-none">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--btn-primary-bg)] inline-block" />
          <span className="font-display font-bold text-[15px] display-tight text-main">jujuscaps</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-4 lg:gap-5 text-xs font-medium text-muted"
        >
          <a href="#intro" className="hover:text-[var(--accent)] transition-colors">Intro</a>
          <a href="#bio" className="hover:text-[var(--accent)] transition-colors">Bio</a>
          <a href="#videos" className="hover:text-[var(--accent)] transition-colors">UGC Videos</a>
          <a href="#photos" className="hover:text-[var(--accent)] transition-colors">UGC Photos</a>
          <a href="#why-me" className="hover:text-[var(--accent)] transition-colors">Why Me?</a>
          <a href="#partnerships" className="hover:text-[var(--accent)] transition-colors">Partnerships</a>
          <a href="#contact" className="hover:text-[var(--accent)] transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-pill-toggle"
            aria-label="Toggle Light and Dark Mode"
            aria-pressed={theme === 'dark'}
            title="Switch Light or Dark Appearance"
          >
            <span className="theme-pill-thumb" aria-hidden="true" />
            <span className="theme-pill-label" data-mode="light">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              <span>Light</span>
            </span>
            <span className="theme-pill-label" data-mode="dark">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
              <span>Dark</span>
            </span>
          </button>

          <a href="#contact" className="btn-primary text-xs px-4 h-8 inline-flex items-center rounded-full active:scale-95">
            Work With Me
          </a>
        </div>
      </div>
    </header>
  );
}
