import { useCallback, useEffect, useRef, useState } from "react";

// Full-screen photo viewer shared by the event galleries and the programme
// pages. `photos` items need { n, w, h, tw, th, alt }; `photoSrc(photo, small)`
// returns the full-size or thumbnail URL. The alt text doubles as the caption.
const SLIDESHOW_MS = 4000;

// Full-screen photo viewer: arrow keys / swipe to move, Esc to close,
// a thumbnail filmstrip to jump, and an optional slideshow.
function PhotoLightbox({ title, photos, photoSrc, index, onIndex, onClose }) {
  const total = photos.length;
  const photo = photos[index];
  const [playing, setPlaying] = useState(false);
  const closeRef = useRef(null);
  const stripRef = useRef(null);
  const touchX = useRef(null);

  const go = useCallback((delta) => onIndex((index + delta + total) % total), [index, total, onIndex]);

  // Lock page scroll and move focus into the dialog while it's open.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") { setPlaying(false); go(1); }
      else if (e.key === "ArrowLeft") { setPlaying(false); go(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => go(1), SLIDESHOW_MS);
    return () => clearTimeout(t);
  }, [playing, index, go]);

  // Keep the active thumbnail in view and warm up the neighbouring photos.
  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector('[aria-current="true"]');
    if (strip && active) {
      strip.scrollTo({ left: active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2, behavior: "smooth" });
    }
    [1, -1].forEach((d) => {
      const img = new Image();
      img.src = photoSrc(photos[(index + d + total) % total]);
    });
  }, [index, photos, total, photoSrc]);

  // Simple focus trap so Tab stays inside the dialog.
  const onDialogKeyDown = (e) => {
    if (e.key !== "Tab") return;
    const focusable = e.currentTarget.querySelectorAll("button");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  return (
    <div
      className="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photo viewer`}
      onKeyDown={onDialogKeyDown}
    >
      <div className="gallery-lightbox-bar">
        <span className="gallery-lightbox-count" aria-live="polite">{index + 1} / {total}</span>
        <div className="d-flex gap-2">
          <button type="button" className="gallery-lightbox-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
            <i className={`fa ${playing ? "fa-pause" : "fa-play"}`} aria-hidden="true" />
          </button>
          <button type="button" ref={closeRef} className="gallery-lightbox-btn" onClick={onClose} aria-label="Close photo viewer">
            <i className="fa fa-times" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="gallery-lightbox-stage"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) { setPlaying(false); go(dx < 0 ? 1 : -1); }
        }}
      >
        <button type="button" className="gallery-lightbox-nav prev" onClick={() => { setPlaying(false); go(-1); }} aria-label="Previous photo">
          <i className="fa fa-chevron-left" aria-hidden="true" />
        </button>
        <figure className="gallery-lightbox-figure" key={photo.n}>
          <img
            src={photoSrc(photo)}
            width={photo.w}
            height={photo.h}
            alt={photo.alt}
            draggable={false}
          />
          <figcaption>{photo.alt}</figcaption>
        </figure>
        <button type="button" className="gallery-lightbox-nav next" onClick={() => { setPlaying(false); go(1); }} aria-label="Next photo">
          <i className="fa fa-chevron-right" aria-hidden="true" />
        </button>
      </div>

      <div className="gallery-lightbox-strip" ref={stripRef}>
        {photos.map((p, i) => (
          <button
            type="button"
            key={p.n}
            className="gallery-lightbox-thumb"
            aria-current={i === index ? "true" : undefined}
            aria-label={`Show photo ${i + 1} of ${total}`}
            onClick={() => { setPlaying(false); onIndex(i); }}
          >
            <img src={photoSrc(p, true)} alt="" width={p.tw} height={p.th} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default PhotoLightbox;
