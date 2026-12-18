export default function PhotoLightbox({ photo, onClose }) {
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bento-card w-full max-w-3xl overflow-hidden relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full btn-secondary flex items-center justify-center text-xs font-bold cursor-pointer"
          aria-label="Close photo preview"
        >
          ✕
        </button>
        <div className="aspect-[16/10] w-full bg-black">
          <img src={photo.src} alt={photo.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono-spec text-[11px] font-semibold uppercase tracking-wider accent-text block mb-1">
              {photo.meta}
            </span>
            <h3 className="font-display text-xl font-bold display-tight text-main">{photo.title}</h3>
            <p className="text-xs sm:text-sm text-muted mt-1">{photo.desc}</p>
          </div>
          <a href="#contact" onClick={onClose} className="shrink-0 btn-primary text-xs px-5 py-3 rounded-full text-center">
            Book Similar Shoot →
          </a>
        </div>
      </div>
    </div>
  );
}
