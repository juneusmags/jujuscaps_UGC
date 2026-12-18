import { WHY_ME_ITEMS } from '../data/portfolioData';

export default function WhyMeSection() {
  return (
    <section id="why-me" className="py-12 sm:py-16 px-4 sm:px-6 border-t border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-8 reveal-up">
          <span className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider accent-text block mb-1">
            Why Me?
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold display-tight text-main leading-tight">
            Visuals are only the surface of what I do. Sure, 
            I can direct cinema-grade videos and compose clean, studio-lit product photography—but 
            aesthetics aren't the end goal. With years of experience behind the camera and a technical 
            problem-solving background, I combine analytical creative direction with consumer psychology to 
            engineer content that disarms ad fatigue, de-risks the purchase, and converts your ideal viewer into a 
            paying customer.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 reveal-up">
          {WHY_ME_ITEMS.map((item) => (
            <div key={item.num} className="bento-card p-5 sm:p-6">
              <div className="font-mono-spec text-[11px] font-semibold accent-text mb-1.5">{item.num}</div>
              <h3 className="font-display text-base font-bold display-tight text-main mb-2">{item.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
