import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import NotFound from "./NotFound";
import YouTubeEmbed from "../components/YouTubeEmbed";
import { EVENTS, eventPhotoSrc, getEvent } from "../data/events";

const SLIDESHOW_MS = 4000;

// Full-screen photo viewer: arrow keys / swipe to move, Esc to close,
// a thumbnail filmstrip to jump, and an optional slideshow.
function Lightbox({ event, index, onIndex, onClose }) {
  const photos = event.photos;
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
      img.src = eventPhotoSrc(event.slug, photos[(index + d + total) % total].n);
    });
  }, [index, event.slug, photos, total]);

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
      aria-label={`${event.title} photo viewer`}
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
            src={eventPhotoSrc(event.slug, photo.n)}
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
            <img src={eventPhotoSrc(event.slug, p.n, true)} alt="" width={p.tw} height={p.th} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function EventGallery() {
  const { slug } = useParams();
  const event = getEvent(slug);
  const [open, setOpen] = useState(null);
  const lastTrigger = useRef(null);

  const close = useCallback(() => {
    setOpen(null);
    // Return focus to the tile that opened the viewer.
    setTimeout(() => lastTrigger.current?.focus(), 0);
  }, []);

  // Close the viewer if the user navigates to another event's gallery.
  useEffect(() => { setOpen(null); }, [slug]);

  if (!event) return <NotFound />;

  const others = EVENTS.filter((e) => e.slug !== event.slug);

  return (
    <div>
      <Seo
        title={`${event.title} Photo Gallery`}
        description={`Photo gallery from SambaSports Youth Trust's ${event.title} in Kwale County, Kenya: ${event.photos.length} photos from the event.`}
        path={`/events/${event.slug}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: event.title, path: `/events/${event.slug}` },
        ]}
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">{event.title}</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/events">Events</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Gallery</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 700 }}>
            <h2 className="display-6 mb-3">Event Gallery</h2>
            <p className="mb-3">{event.summary}</p>
            <p className="gallery-hint mb-0">
              <i className="fa fa-images text-danger me-2" aria-hidden="true" />
              {event.photos.length} photos. Select any photo to open it full screen, then use the arrows, swipe, or play the slideshow.
            </p>
          </div>

          <ul className="gallery-masonry">
            {event.photos.map((p, i) => (
              <li key={p.n} className="gallery-item">
                <button
                  type="button"
                  className="gallery-tile"
                  onClick={(e) => { lastTrigger.current = e.currentTarget; setOpen(i); }}
                  aria-label={`Open photo ${i + 1} of ${event.photos.length}: ${p.alt}`}
                >
                  <img
                    src={eventPhotoSrc(event.slug, p.n, true)}
                    width={p.tw}
                    height={p.th}
                    alt={p.alt}
                    loading={i < 6 ? "eager" : "lazy"}
                    draggable={false}
                  />
                  <span className="gallery-tile-overlay" aria-hidden="true">
                    <i className="fa fa-expand" />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {event.video && (
            <div className="row justify-content-center mt-5 pt-4">
              <div className="col-lg-9 text-center">
                <h2 className="h4 mb-4"><i className="fab fa-youtube text-danger me-2" aria-hidden="true" />Watch the Video</h2>
                <YouTubeEmbed id={event.video.id} title={event.video.title} />
              </div>
            </div>
          )}

          <div className="gallery-more mt-5 pt-4 text-center">
            <h2 className="h4 mb-4">More Event Galleries</h2>
            <div className="row g-4 justify-content-center">
              {others.map((o) => (
                <div className="col-md-6 col-lg-4" key={o.slug}>
                  <Link to={`/events/${o.slug}`} className="gallery-more-card">
                    <img
                      src={eventPhotoSrc(o.slug, o.photos[0].n, true)}
                      width={o.photos[0].tw}
                      height={o.photos[0].th}
                      alt={o.photos[0].alt}
                      loading="lazy"
                      style={{ objectPosition: o.coverPosition }}
                    />
                    <span className="gallery-more-label">
                      {o.title}
                      <small>{o.photos.length} photos <i className="fa fa-arrow-right ms-2" aria-hidden="true" /></small>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
            <Link to="/events" className="btn btn-outline-danger py-2 px-4 mt-4">
              <i className="fa fa-arrow-left me-2" aria-hidden="true" />Back to Events
            </Link>
          </div>
        </div>
      </div>

      {open !== null && (
        <Lightbox event={event} index={open} onIndex={setOpen} onClose={close} />
      )}
    </div>
  );
}

export default EventGallery;
