import { useCallback, useEffect, useRef, useState } from "react";
import PhotoLightbox from "../components/PhotoLightbox";
import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import NotFound from "./NotFound";
import YouTubeEmbed from "../components/YouTubeEmbed";
import { EVENTS, eventPhotoSrc, getEvent } from "../data/events";

function EventGallery() {
  const { slug } = useParams();
  const event = getEvent(slug);
  const [open, setOpen] = useState(null);
  const lastTrigger = useRef(null);
  const eventSlug = event?.slug;
  const photoSrc = useCallback((p, small) => eventPhotoSrc(eventSlug, p.n, small), [eventSlug]);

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
        <PhotoLightbox title={event.title} photos={event.photos} photoSrc={photoSrc} index={open} onIndex={setOpen} onClose={close} />
      )}
    </div>
  );
}

export default EventGallery;
