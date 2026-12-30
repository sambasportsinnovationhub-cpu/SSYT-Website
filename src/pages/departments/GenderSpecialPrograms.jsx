import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Seo from "../../components/Seo";
import CountUp from "../../components/CountUp";
import PhotoLightbox from "../../components/PhotoLightbox";
import { avatarSrcSet } from "../../components/TeamMemberCard";
import { GENDER_PROJECTS, programPhotoSrc } from "../../data/genderPrograms";

// Each project in src/data/genderPrograms.js gets one <section>. Every block
// below is optional and only renders when the project has that content, so a
// project never shows an empty or made-up section.

const PREVIEW_PHOTOS = 12;

function SectionHead({ icon, kicker, title, center = true, light = false }) {
  return (
    <div className={center ? "text-center mx-auto mb-4" : "mb-3"} style={center ? { maxWidth: 680 } : undefined}>
      <span className={`proj-kicker${light ? " proj-kicker-light" : ""}`}><i className={`fa ${icon} me-2`} aria-hidden="true" />{kicker}</span>
      <h3 className={`proj-h3${light ? " text-white" : ""}`}>{title}</h3>
    </div>
  );
}

function ProjectGallery({ project }) {
  const { slug, name, photos } = project;
  const [open, setOpen] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const lastTrigger = useRef(null);
  const firstNew = useRef(null);
  const photoSrc = useCallback((p, small) => programPhotoSrc(slug, p.n, small), [slug]);

  const close = useCallback(() => {
    setOpen(null);
    setTimeout(() => lastTrigger.current?.focus(), 0);
  }, []);

  const visible = showAll ? photos : photos.slice(0, PREVIEW_PHOTOS);

  return (
    <div>
      <SectionHead icon="fa-images" kicker="Photo Gallery" title={`${name} in Pictures`} />
      <p className="gallery-hint text-center mx-auto mb-4" style={{ maxWidth: 680 }}>
        {photos.length} photos. Select any photo to open it full screen, then use the arrows, swipe, or play the slideshow.
      </p>

      <ul className="gallery-masonry" id={`${slug}-photos`}>
        {visible.map((p, i) => (
          <li key={p.n} className="gallery-item">
            <button
              type="button"
              ref={i === PREVIEW_PHOTOS ? firstNew : undefined}
              className="gallery-tile"
              onClick={(e) => { lastTrigger.current = e.currentTarget; setOpen(i); }}
              aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`}
            >
              <img
                src={photoSrc(p, true)}
                width={p.tw}
                height={p.th}
                alt={p.alt}
                loading="lazy"
                draggable={false}
              />
              <span className="gallery-tile-overlay" aria-hidden="true">
                <i className="fa fa-expand" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {photos.length > PREVIEW_PHOTOS && (
        <div className="text-center mt-4">
          <button
            type="button"
            className="proj-more-btn"
            aria-expanded={showAll}
            aria-controls={`${slug}-photos`}
            onClick={() => {
              const opening = !showAll;
              setShowAll(opening);
              // Keyboard users carry on from the first newly shown photo.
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
        <PhotoLightbox title={name} photos={photos} photoSrc={photoSrc} index={open} onIndex={setOpen} onClose={close} />
      )}
    </div>
  );
}

// Self-hosted video at its original resolution, never re-encoded. Nothing
// downloads until the visitor presses play (preload="none"); the browser's
// own controls give full screen.
function ProjectVideo({ video, name }) {
  return (
    <div className="proj-video-wrap">
      <SectionHead icon="fa-play-circle" kicker="Watch" title={`${name} in Action`} />
      <figure className="proj-video mx-auto">
        <video
          controls
          playsInline
          preload="none"
          poster={video.poster}
          width={video.w}
          height={video.h}
          aria-label={video.title}
        >
          <source src={video.src} type="video/mp4" />
          Your browser can't play this video.
        </video>
        <figcaption>{video.title}</figcaption>
      </figure>
    </div>
  );
}

function ProjectSection({ project: p }) {
  const heroBase = `/img/programs/${p.slug}/hero`;
  const headingId = `${p.slug}-title`;

  return (
    <section id={p.slug} className="proj" aria-labelledby={headingId}>
      {/* Hero band */}
      <div className="proj-hero">
        <div className="container">
          <div className="proj-hero-grid">
            <div className="proj-hero-text">
              <span className="proj-tag"><i className={`fa ${p.focusIcon} me-2`} aria-hidden="true" />{p.focus}</span>
              <h2 id={headingId} className="proj-title">{p.title}</h2>
              <p className="proj-tagline">{p.tagline}</p>
              <p className="proj-intro">{p.intro}</p>
              {p.intro2 && <p className="proj-intro">{p.intro2}</p>}
              <ul className="proj-facts">
                {p.facts.map((f) => (
                  <li key={f.label}><i className={`fa ${f.icon}`} aria-hidden="true" /><span><small>{f.label}</small>{f.text}</span></li>
                ))}
              </ul>
            </div>
            <figure className="proj-hero-photo">
              <img
                src={`${heroBase}.jpg`}
                srcSet={`${heroBase}-800.jpg 800w, ${heroBase}.jpg 1600w`}
                sizes="(min-width: 992px) 560px, 92vw"
                width={p.hero.w}
                height={p.hero.h}
                alt={p.hero.alt}
                loading="lazy"
              />
              {p.heroStat && (
                <figcaption className="proj-hero-badge">
                  <strong><CountUp end={p.heroStat.value} /></strong>
                  <span>{p.heroStat.label}</span>
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Problem / context */}
        {p.context && (
          <div className="proj-block">
            <div className="proj-context">
              <div className="proj-context-problem">
                <SectionHead icon="fa-exclamation-circle" kicker="Why It Matters" title={p.context.title} center={false} />
                {p.context.text.map((t) => <p key={t}>{t}</p>)}
              </div>
              <div className="proj-context-answer">
                <i className="fa fa-lightbulb" aria-hidden="true" />
                <p className="mb-0">{p.context.answer}</p>
              </div>
            </div>
          </div>
        )}

        {/* Milestones */}
        {p.milestones?.length > 0 && (
          <div className="proj-block">
            <SectionHead icon="fa-flag" kicker="What We Have Achieved" title={p.milestones.length > 1 ? "Key Milestones" : "Key Milestone"} />
            <div className="row g-4 justify-content-center">
              {p.milestones.map((m) => (
                <div className="col-md-6 col-lg-4" key={m.label}>
                  <div className="proj-milestone h-100">
                    <div className="proj-milestone-top">
                      {m.value ? (
                        <span className="proj-milestone-num"><CountUp end={m.value} />{m.suffix}</span>
                      ) : (
                        <span className="proj-milestone-icon"><i className={`fa ${m.icon}`} aria-hidden="true" /></span>
                      )}
                      <h4 className="proj-milestone-label">{m.label}</h4>
                    </div>
                    <p className="mb-0">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
            {(p.milestoneSummary || p.milestoneNote) && (
              <div className="proj-milestone-note">
                {p.milestoneSummary && <p><strong>Key milestone:</strong> {p.milestoneSummary}</p>}
                {p.milestoneNote && <p className="mb-0"><i className="fa fa-chalkboard-teacher me-2" aria-hidden="true" />{p.milestoneNote}</p>}
              </div>
            )}
          </div>
        )}

        {/* Objectives + where */}
        <div className="proj-block">
          <div className="proj-split">
            <div>
              <SectionHead icon="fa-bullseye" kicker="Our Aim" title="Objectives" center={false} />
              <p className="mb-4">The project aims to:</p>
              <ol className="proj-objectives">
                {p.objectives.map((o, i) => (
                  <li key={o.text}>
                    <span className="proj-objective-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span className="proj-objective-icon" aria-hidden="true"><i className={`fa ${o.icon}`} /></span>
                    <span>{o.text}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <aside className="proj-where" aria-labelledby={`${p.slug}-where`}>
                <i className="fa fa-map-marked-alt proj-where-mark" aria-hidden="true" />
                <h3 className="proj-where-title" id={`${p.slug}-where`}>Where We Work</h3>
                {p.where.text && <p>{p.where.text}</p>}
                <ul className={`proj-places${p.where.places.some((x) => x.sub) ? " is-stacked" : ""}`}>
                  {p.where.places.map((place) => (
                    <li key={place.name}>
                      <i className="fa fa-map-marker-alt" aria-hidden="true" />
                      <span>{place.name}{place.sub && <small>{place.sub}</small>}</span>
                    </li>
                  ))}
                </ul>
                {p.where.note && (
                  <p className="proj-where-note mb-0"><i className="fa fa-handshake me-2" aria-hidden="true" />{p.where.note}</p>
                )}
                {p.timeline && (
                  <dl className="proj-timeline">
                    {p.timeline.map((t) => (
                      <div key={t.label}>
                        <dt>{t.label}</dt>
                        <dd>{t.live && <span className="proj-live" aria-hidden="true" />}{t.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </aside>
            </div>
          </div>
        </div>

        {/* Activities */}
        <div className="proj-block">
          <SectionHead icon="fa-tasks" kicker="How We Work" title="Key Activities" />
          <div className="row g-4">
            {p.activities.map((a) => (
              <div className="col-sm-6 col-lg-4" key={a.text}>
                <div className="proj-activity h-100">
                  <span className="proj-activity-icon" aria-hidden="true"><i className={`fa ${a.icon}`} /></span>
                  <p className="mb-0">{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Outcomes */}
      {p.outcome && (
        <div className="proj-outcome">
          <div className="container">
            <div className="proj-split is-rev is-center">
              <div>
                <SectionHead icon="fa-seedling" kicker="The Difference" title="Key Outcomes" center={false} light />
                <p className="proj-outcome-text mb-0">{p.outcome}</p>
              </div>
              <div>
                <ul className="proj-outcome-list">
                  {p.outcomeHighlights.map((o) => (
                    <li key={o.text}>
                      <span aria-hidden="true"><i className={`fa ${o.icon}`} /></span>
                      {o.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Funder & partners */}
      {p.partners && (
        <div className="proj-outcome">
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-lg-4">
                <SectionHead icon="fa-handshake" kicker="Working Together" title="Funder & Partners" center={false} light />
                <div className="proj-funder">
                  <small>Funder / Donor</small>
                  <strong>{p.funder}</strong>
                </div>
              </div>
              <div className="col-lg-8">
                <ul className="proj-partner-list">
                  {p.partners.map((x) => (
                    <li key={x.name}>
                      <strong>{x.name}</strong>
                      <span>{x.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        {/* Video */}
        {p.video && (
          <div className="proj-block">
            <ProjectVideo video={p.video} name={p.name} />
          </div>
        )}

        {/* Gallery */}
        {p.photos?.length > 0 && (
          <div className="proj-block">
            <ProjectGallery project={p} />
          </div>
        )}

        {/* Next phase */}
        {p.next && (
          <div className="proj-block">
            <div className="proj-split is-rev">
              <div>
                <SectionHead icon="fa-road" kicker="Looking Ahead" title="Future Activities and Events" center={false} />
                <p className="mb-0">{p.nextIntro}</p>
              </div>
              <div>
                <ol className="proj-next">
                  {p.next.map((n) => (
                    <li key={n.text}>
                      <span className="proj-next-icon" aria-hidden="true"><i className={`fa ${n.icon}`} /></span>
                      <span>{n.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* Vision */}
        {p.vision && (
          <figure className="proj-vision">
            <i className="fa fa-quote-left proj-vision-mark" aria-hidden="true" />
            <blockquote className="mb-0"><p className="mb-0">{p.vision}</p></blockquote>
            <figcaption>{p.title}</figcaption>
          </figure>
        )}

        {/* Contact */}
        {p.contact && (
          <div className="proj-contact">
            <img
              src={`/img/${p.contact.img}`}
              srcSet={avatarSrcSet(p.contact.img)}
              sizes="80px"
              width={80}
              height={80}
              alt={p.contact.name}
              loading="lazy"
            />
            <div className="proj-contact-text">
              <small>Contact person</small>
              <strong>{p.contact.name}</strong>
              <span>{p.contact.role}</span>
            </div>
            <a className="proj-contact-btn" href={`mailto:${p.contact.email}?subject=${encodeURIComponent(p.title)}`}>
              <i className="fa fa-envelope me-2" aria-hidden="true" />{p.contact.email}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function GenderSpecialPrograms() {
  const { hash } = useLocation();

  // Arriving with #emprotect or #sport-coach-plus (e.g. from another page):
  // Layout scrolls to the top on route change, so jump after it has.
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "instant", block: "start" });
    }, 150);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <div>
      <Seo
        title="Gender & Special Programs"
        description="SambaSports Youth Trust's Gender & Special Programs: EmProtect+, child protection in Mombasa County with Terre des Hommes Netherlands, and Sport Coach+, mental health and wellbeing through sport in Kakuma and Nairobi."
        path="/departments/gender-special-programs"
        image="/img/programs/emprotect/hero.jpg"
        imageWidth={1600}
        imageHeight={794}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Programs", path: "/programs" },
          { name: "Gender & Special Programs", path: "/departments/gender-special-programs" },
        ]}
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Gender &amp; Special Programs</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/programs">Programs</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Gender &amp; Special Programs</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Intro + project jump links */}
      <div className="container-xxl pb-5">
        <div className="container">
          <div className="text-center mx-auto" style={{ maxWidth: 760 }}>
            <h2 className="display-6 mb-3">Our Projects</h2>
            <p className="mb-4">Programs championing gender equity and diversity within our youth community.</p>
            <nav aria-label="Projects in Gender & Special Programs">
              <ul className="proj-jump">
                {GENDER_PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <a href={`#${p.slug}`}>
                      <span className="proj-jump-icon" aria-hidden="true"><i className={`fa ${p.focusIcon}`} /></span>
                      <span className="proj-jump-text"><strong>{p.name}</strong><small>{p.focus}</small></span>
                      <i className="fa fa-arrow-down proj-jump-go" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {GENDER_PROJECTS.map((p) => (
        <ProjectSection key={p.slug} project={p} />
      ))}

      {/* CTA */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="rounded-4 p-5 bg-brand-gradient-green">
                <h2 className="mb-3 text-white">Stand With Every Young Person</h2>
                <p className="mb-4 text-white-50">Partner with us, volunteer or mentor, and help build safe, supportive communities for children and young people.</p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link className="btn btn-danger rounded-pill px-4 py-2" to="/get-involved">
                    <i className="fas fa-hands-helping me-2" aria-hidden="true" /> Get Involved
                  </Link>
                  <Link className="btn btn-outline-light rounded-pill px-4 py-2" to="/get-involved/partner">
                    <i className="fas fa-handshake me-2" aria-hidden="true" /> Partner With Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GenderSpecialPrograms;
