import { useCallback, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PhotoLightbox from "../components/PhotoLightbox";
import NotFound from "./NotFound";
import { TRANSITION, transitionPhotoSrc } from "../data/transition";
import { TRANSITION_PATH, transitionIsLive } from "../lib/transition";

// The 2026 → 2027 New Year message, "Read More" target of the popup
// (src/components/TransitionMessage.jsx). It carries the ED's two write-ups
// merged, word for word, with nothing repeated (src/data/transition.js).
// Temporary: noindex, kept out of the sitemap and llms.txt, and it shows
// NotFound once the message expires (src/lib/transition.js).

function Kicker({ icon, children, light = false }) {
  return (
    <span className={`tn-kicker${light ? " is-light" : ""}`}>
      <i className={`fa ${icon} me-2`} aria-hidden="true" />
      {children}
    </span>
  );
}

function Gallery({ id, title, photos, preview }) {
  const [open, setOpen] = useState(null);
  const [showAll, setShowAll] = useState(!preview || photos.length <= preview);
  const lastTrigger = useRef(null);
  const firstNew = useRef(null);
  const photoSrc = useCallback((p, small) => transitionPhotoSrc(p.n, small), []);
  const close = useCallback(() => {
    setOpen(null);
    setTimeout(() => lastTrigger.current?.focus(), 0);
  }, []);
  const visible = showAll ? photos : photos.slice(0, preview);

  return (
    <>
      <ul className="gallery-masonry" id={id}>
        {visible.map((p, i) => (
          <li key={p.n} className="gallery-item">
            <button
              type="button"
              ref={i === preview ? firstNew : undefined}
              className="gallery-tile"
              onClick={(e) => { lastTrigger.current = e.currentTarget; setOpen(i); }}
              aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`}
            >
              <img src={photoSrc(p, true)} width={p.tw} height={p.th} alt={p.alt} loading="lazy" draggable={false} />
              <span className="gallery-tile-overlay" aria-hidden="true">
                <i className="fa fa-expand" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {preview && photos.length > preview && (
        <div className="text-center mt-4">
          <button
            type="button"
            className="proj-more-btn"
            aria-expanded={showAll}
            aria-controls={id}
            onClick={() => {
              const opening = !showAll;
              setShowAll(opening);
              if (opening) setTimeout(() => firstNew.current?.focus({ preventScroll: true }), 0);
            }}
          >
            {showAll ? (
              <><i className="fa fa-chevron-up me-2" aria-hidden="true" />Show fewer photos</>
            ) : (
              <><i className="fa fa-images me-2" aria-hidden="true" />Show all {photos.length} photos</>
            )}
          </button>
        </div>
      )}
      {open !== null && (
        <PhotoLightbox title={title} photos={photos} photoSrc={photoSrc} index={open} onIndex={setOpen} onClose={close} />
      )}
    </>
  );
}

function Milestone({ m, i }) {
  return (
    <li className="tn-mile">
      <span className="tn-mile-num" aria-hidden="true">{i + 1}</span>
      <article className="tn-mile-card">
        <div className="tn-mile-head">
          <span className="tn-mile-icon" aria-hidden="true"><i className={`fa ${m.icon}`} /></span>
          <h3 className="tn-mile-title">
            <span className="visually-hidden">{i + 1}. </span>
            {m.title}
          </h3>
        </div>
        {m.stats?.length > 0 && (
          <ul className="tn-mile-stats" aria-label="At a glance">
            {m.stats.map((s) => (
              <li key={s.value + s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        )}
        {m.text.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
        {m.slogan && (
          <div className="tn-mile-slogan">
            <p className="tn-mile-slogan-intro">{m.slogan.intro}</p>
            {m.slogan.lines.map((l) => <p key={l} className="tn-mile-slogan-line">{l}</p>)}
          </div>
        )}
        {m.after?.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
        {m.links?.length > 0 && (
          <div className="tn-mile-links">
            {m.links.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label} <i className="fa fa-arrow-right ms-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}

function Transition() {
  if (!transitionIsLive()) return <NotFound />;

  const {
    headline, electionIntro, title, kicker, openingTag, hero, facts, intro, funDayMore, whyPlay,
    year, call, peace, action, festival, message, photos, yearPhotos, hashtags,
  } = TRANSITION;

  return (
    <>
      <Seo
        title="2026 – 2027 Transition: From Play to Purpose"
        description="Our New Year message: the Diani Mega Fest Family Fun Day, our 2026 milestones, and our call to play for peace, not political division, in Kenya's 2027 election year."
        path={TRANSITION_PATH}
        image={hero.src}
        imageWidth={hero.w}
        imageHeight={hero.h}
        noindex
      />

      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">2026 – 2027 Transition</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">2026 – 2027 Transition</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Headline */}
      <section className="container tn-intro">
        <div className="tn-split">
          <div>
            <Kicker icon="fa-star">{kicker}</Kicker>
            <h2 className="tn-title">{headline}</h2>
            <p className="tn-opening-tag">{openingTag}</p>
            <p className="tn-lead tn-lead-strong">{electionIntro}</p>
          </div>
          <figure className="tn-hero">
            <img
              src={hero.src}
              srcSet={`${hero.small} 800w, ${hero.src} 1600w`}
              sizes="(min-width: 992px) 560px, 100vw"
              width={hero.w}
              height={hero.h}
              alt={hero.alt}
              fetchPriority="high"
            />
            <figcaption className="tn-hero-tag">
              <i className="fa fa-heart me-2" aria-hidden="true" />Let children play
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Diani Mega Fest: the Fun Day */}
      <section className="container tn-funday">
        <div className="text-center mx-auto tn-head">
          <Kicker icon="fa-futbol">Family Fun Day</Kicker>
          <h2 className="tn-h2">{title}</h2>
        </div>
        <div className="tn-prose">
          {[...intro, ...funDayMore].map((p) => <p key={p.slice(0, 24)} className="tn-lead">{p}</p>)}
        </div>
        <ul className="tn-facts" aria-label="The day at a glance">
          {facts.map((f) => (
            <li key={f.label}>
              <i className={`fa ${f.icon}`} aria-hidden="true" />
              <span className="tn-fact-label">{f.label}</span>
              <span className="tn-fact-value">{f.value}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Why play matters */}
      <section className="tn-band tn-cream">
        <div className="container">
          <div className="text-center mx-auto tn-head">
            <Kicker icon="fa-child">Why It Matters</Kicker>
            <h2 className="tn-h2">{whyPlay.title}</h2>
            <p className="tn-sublead">{whyPlay.lead}</p>
          </div>
          <div className="row g-4">
            {whyPlay.points.map((pt, i) => (
              <div className="col-lg-4" key={pt.title}>
                <article className="tn-card">
                  <span className="tn-card-num" aria-hidden="true">0{i + 1}</span>
                  <span className="tn-card-icon" aria-hidden="true"><i className={`fa ${pt.icon}`} /></span>
                  <h3 className="tn-h3">{pt.title}</h3>
                  <p className="mb-0">{pt.text}</p>
                </article>
              </div>
            ))}
          </div>
          <blockquote className="tn-belief">
            <p>{whyPlay.belief}</p>
          </blockquote>
        </div>
      </section>

      {/* 2026 in review */}
      <section className="tn-band tn-year">
        <div className="container">
          <div className="text-center mx-auto tn-head">
            <Kicker icon="fa-trophy">Our Year</Kicker>
            <h2 className="tn-h2">{year.title}</h2>
            {year.intro.map((p) => <p key={p.slice(0, 24)} className="tn-sublead">{p}</p>)}
          </div>
          <p className="tn-miles-intro">{year.milestonesIntro}</p>
          <ol className="tn-miles">
            {year.milestones.map((m, i) => <Milestone key={m.title} m={m} i={i} />)}
          </ol>
          <p className="tn-year-closing">{year.closing}</p>

          <h3 className="tn-h3 text-center mt-5 mb-2">More Moments From Our Work</h3>
          <p className="gallery-hint text-center mx-auto mb-4" style={{ maxWidth: 680 }}>
            {yearPhotos.length} photos. Select any photo to open it full screen, then use the arrows, swipe, or play the slideshow.
          </p>
          <Gallery id="year-photos" title="More moments from our work" photos={yearPhotos} preview={12} />
        </div>
      </section>

      {/* Looking ahead: safer spaces */}
      <section className="tn-band tn-cream">
        <div className="container">
          <div className="text-center mx-auto tn-head">
            <Kicker icon="fa-flag">Looking Ahead</Kicker>
            <h2 className="tn-h2">{call.title}</h2>
            <p className="tn-sublead">{call.lead}</p>
          </div>
          <div className="tn-spaces">
            {/* The chips repeat words from the paragraph below, so screen readers skip them. */}
            <ul aria-hidden="true">
              {call.spaces.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <p className="tn-spaces-text">{call.spacesText}</p>
          </div>
          <div className="tn-urgent">
            <span className="tn-urgent-icon" aria-hidden="true"><i className="fa fa-bullhorn" /></span>
            <div>
              {call.urgency.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* 2027: peace, not political division */}
      <section className="tn-band">
        <div className="container">
          <div className="text-center mx-auto tn-head">
            <Kicker icon="fa-dove">Election Year</Kicker>
            <h2 className="tn-h2">{peace.title}</h2>
          </div>
          <div className="tn-peace">
            {peace.text.map((p, i) => (
              <p key={p.slice(0, 24)} className={i === 1 ? "tn-peace-pull" : undefined}>{p}</p>
            ))}
          </div>

          <div className="tn-action">
            <Kicker icon="fa-handshake" light>Call to Action</Kicker>
            <h2 className="tn-action-title">{action.title}</h2>
            {action.text.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <div className="d-flex flex-wrap gap-3 mt-4">
              <Link to="/get-involved/partner" className="btn btn-danger rounded-pill px-4 py-3">
                <i className="fa fa-handshake me-2" aria-hidden="true" />Partner With Us
              </Link>
              <Link to="/get-involved" className="tn-ghost-btn rounded-pill px-4 py-3">
                Other Ways to Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Festival + Fun Day gallery */}
      <section className="tn-band tn-cream">
        <div className="container">
          <div className="text-center mx-auto tn-head">
            <Kicker icon="fa-music">The Festival</Kicker>
            <h2 className="tn-h2">{festival.title}</h2>
            {festival.text.map((p) => <p key={p.slice(0, 24)} className="tn-sublead">{p}</p>)}
          </div>
          <h3 className="tn-h3 text-center mb-2">Moments From the Family Fun Day</h3>
          <p className="gallery-hint text-center mx-auto mb-4" style={{ maxWidth: 680 }}>
            {photos.length} photos. Select any photo to open it full screen, then use the arrows, swipe, or play the slideshow.
          </p>
          <Gallery id="funday-photos" title="Diani Mega Fest Family Fun Day" photos={photos} />
        </div>
      </section>

      {/* The message */}
      <section className="tn-message">
        <div className="container text-center">
          <Kicker icon="fa-envelope-open-text" light>{message.title}</Kicker>
          <h2 className="visually-hidden">{message.title}</h2>
          <p className="tn-message-intro">{message.intro}</p>
          <p className="tn-message-lines">
            {message.lines.map((l) => <span key={l}>{l}</span>)}
          </p>
          <p className="tn-message-closing">{message.closing}</p>
          {message.closingMore.map((p) => <p key={p.slice(0, 24)} className="tn-message-closing">{p}</p>)}
          <p className="tn-signoff">{message.signoff}</p>
          <p className="tn-tags">{hashtags.join("  ")}</p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <Link to="/get-involved" className="btn btn-danger rounded-pill px-4 py-3">
              <i className="fa fa-hands-helping me-2" aria-hidden="true" />Get Involved
            </Link>
            <Link to="/blog" className="tn-ghost-btn rounded-pill px-4 py-3">
              More Stories From the Field
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Transition;
