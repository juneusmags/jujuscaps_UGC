import { useState } from 'react';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    const email = 'jbm9397@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('input');
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2600);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 border-t border-[var(--border-hairline)]">
      <div className="max-w-5xl mx-auto">
        <div className="bento-card p-6 sm:p-8 lg:p-10 reveal-up">
          <div className="max-w-lg">
            <span className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider accent-text block mb-1.5">
              Contact Me
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold display-tight text-main leading-tight mb-3">
              Let's Work Together!
            </h2>
            {/* <p className="text-xs sm:text-sm text-muted leading-relaxed mb-5">
              Send your product brief or campaign goals—I’ll reply within 24 hours with custom hook angles, rates, and 5–7 day turnaround availability.
            </p> */}

            <div className="bento-subcard p-3.5 mb-4">
              <div className="font-mono-spec text-[10px] font-semibold uppercase tracking-wider text-muted mb-1">
                Email Me! :
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href="mailto:jbm9397@gmail.com"
                  className="text-xs sm:text-sm font-bold text-main hover:text-[var(--accent)] transition-colors truncate"
                >
                  jbm9397@gmail.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 px-3.5 py-1.5 rounded-full btn-primary text-[11px] active:scale-95 cursor-pointer"
                >
                  {copiedEmail ? 'Copied!' : 'Copy Email'}
                </button>
              </div>
              {copiedEmail && (
                <div className="font-mono-spec text-[11px] font-semibold accent-text mt-1.5">
                  ✓ Copied jbm9397@gmail.com
                </div>
              )}
            </div>

            <div className="font-mono-spec text-[11px] text-muted space-y-1">
              <div>Location: Washington D.C / Maryland / Virginia</div>
            </div>

            <div className="pt-5 mt-5 border-t border-[var(--border-hairline)] flex items-center gap-3 text-xs font-semibold accent-text">
              <a href="https://instagram.com/jujuscaps" target="_blank" rel="noopener noreferrer" className="hover:underline">
                Instagram
              </a>
              <span className="text-muted">•</span>
              <a href="https://tiktok.com/@juneus.magsakay" target="_blank" rel="noopener noreferrer" className="hover:underline">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
