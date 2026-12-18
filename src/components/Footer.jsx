export default function Footer({ onToggleTheme }) {
  return (
    <footer
      className="border-t border-[var(--border-hairline)] h-12 px-4 sm:px-6 flex items-center"
      style={{ backgroundColor: 'var(--bg-card-secondary)' }}
    >
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between gap-4 text-[11px] text-muted">
        <div>
          <span className="font-display font-bold text-main">jujuscaps</span> • © 2026 Juneus Magsakay
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-pill-toggle scale-90 origin-right"
            aria-label="Toggle Light and Dark Mode"
          >
            <span className="theme-pill-thumb" aria-hidden="true" />
            <span className="theme-pill-label" data-mode="light"><span>Light</span></span>
            <span className="theme-pill-label" data-mode="dark"><span>Dark</span></span>
          </button>
          <a href="#intro" className="hover:text-[var(--accent)] transition-colors font-semibold">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
