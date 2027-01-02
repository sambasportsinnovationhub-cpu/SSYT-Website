import { useCallback, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CountUp from "./CountUp";
import PhotoLightbox from "./PhotoLightbox";
import { avatarSrcSet } from "./TeamMemberCard";

// One project, laid out the same way wherever it appears: the Gender & Special
// Programs page (EmProtect+, Sport Coach+) and the project pages (Shared
// Futures). The data shape is documented in src/data/genderPrograms.js. Every
// block renders only when the project has that data, so a project never shows
// an empty or made-up section. Photos live in public/img/programs/<slug>/.

export const programPhotoSrc = (slug, n, small = false) => `/img/programs/${slug}/${n}${small ? "-sm" : ""}.jpg`;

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


// Milestone cards: a figure (counted up) or an icon, a label and the text.
// m.prefix / m.suffix wrap the figure (e.g. "~", "+").
function MilestoneCards({ items, labelTag: Label, cols = "col-md-6 col-lg-4" }) {
  return (
    <div className="row g-4 justify-content-center">
      {items.map((m) => (
        <div className={cols} key={m.label}>
          <div className="proj-milestone h-100">
            <div className="proj-milestone-top">
              {m.value ? (
                <span className="proj-milestone-num">{m.prefix}<CountUp end={m.value} />{m.suffix}</span>
              ) : (
                <span className="proj-milestone-icon"><i className={`fa ${m.icon}`} aria-hidden="true" /></span>
              )}
              <Label className="proj-milestone-label">{m.label}</Label>
            </div>
            <p className="mb-0">{m.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProjectSection({ project: p }) {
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
            <div className={`proj-context${p.context.answer ? "" : " is-solo"}`}>
              <div className="proj-context-problem">
                <SectionHead icon="fa-exclamation-circle" kicker="Why It Matters" title={p.context.title} center={false} />
                {p.context.text.map((t) => <p key={t}>{t}</p>)}
              </div>
              {p.context.answer && (
                <div className="proj-context-answer">
                  <i className="fa fa-lightbulb" aria-hidden="true" />
                  <p className="mb-0">{p.context.answer}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Milestones */}
        {p.milestones?.length > 0 && (
          <div className="proj-block">
            <SectionHead icon="fa-flag" kicker="What We Have Achieved" title={p.milestones.length > 1 ? "Key Milestones" : "Key Milestone"} />
            {p.milestoneGroups ? (
              p.milestoneGroups.map((g) => (
                <div className="proj-milestone-group" key={g.title}>
                  <h4 className="proj-milestone-group-title">
                    <i className={`fa ${g.icon} me-2`} aria-hidden="true" />{g.title}
                  </h4>
                  <MilestoneCards
                    items={p.milestones.filter((m) => m.group === g.id)}
                    labelTag="h5"
                    cols={p.milestones.filter((m) => m.group === g.id).length % 3 === 0 ? "col-md-6 col-lg-4" : "col-md-6"}
                  />
                </div>
              ))
            ) : (
              <MilestoneCards items={p.milestones} labelTag="h4" />
            )}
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
              <div className={`col-sm-6 ${p.activities.length === 4 ? "col-lg-6" : "col-lg-4"}`} key={a.text}>
                <div className="proj-activity h-100">
                  <span className="proj-activity-icon" aria-hidden="true"><i className={`fa ${a.icon}`} /></span>
                  {a.title && <h4 className="proj-activity-title">{a.title}</h4>}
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
                      {x.role && <span>{x.role}</span>}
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

        {/* Earlier stories about the project, from the blog */}
        {p.related?.length > 0 && (
          <div className="proj-block">
            <SectionHead icon="fa-newspaper" kicker="From Our Blog" title={`Stories From ${p.name}`} />
            <div className="row g-4 mt-1">
              {p.related.map((r) => (
                <div className="col-sm-6 col-lg-4" key={r.slug}>
                  <Link className="proj-related h-100" to={`/blog/${r.slug}`}>
                    <img src={`/img/blog/${r.slug}/cover-sm.jpg`} width={r.w} height={r.h} alt={r.alt} loading="lazy" />
                    <span className="proj-related-text">
                      <small>{r.year}</small>
                      <strong>{r.title}</strong>
                      <span className="proj-related-go">Read the story <i className="fa fa-arrow-right ms-1" aria-hidden="true" /></span>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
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
