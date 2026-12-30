import { Link } from "react-router-dom";
import useOwlCarousel from "../hooks/useOwlCarousel";
import useBootstrapCarousel from "../hooks/useBootstrapCarousel";
import Seo from "../components/Seo";
import { HERO_PUBLICATIONS, coverSrc, publicationPath } from "../data/publications";
import { ORGANIZATION, WEBSITE } from "../lib/structuredData";
import TestimonialItems from "../components/TestimonialItems";
import LeadershipGrid from "../components/LeadershipGrid";
import { avatarSrcSet } from "../components/TeamMemberCard";
import PartnerBadge from "../components/PartnerBadge";
import { PARTNER_COUNT, SLIDER_PARTNERS } from "../data/partners";
import { TEAM } from "../data/team";

function Home() {
  const headerCarouselRef = useBootstrapCarousel();

  // Partner logos: five at a time on desktop, sliding on to show the rest.
  useOwlCarousel(".logo-slider", {
    loop: true,
    margin: 20,
    autoplay: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    autoplayTimeout: 2600,
    autoplayHoverPause: true,
    smartSpeed: 700,
    slideBy: 1,
    dots: false,
    nav: true,
    navText: [
      '<i class="fas fa-chevron-left" aria-hidden="true"></i><span class="visually-hidden">Previous partners</span>',
      '<i class="fas fa-chevron-right" aria-hidden="true"></i><span class="visually-hidden">Next partners</span>',
    ],
    responsive: {
      0: { items: 2, margin: 12 },
      576: { items: 3, margin: 16 },
      992: { items: 4 },
      1200: { items: 5 },
    },
  });

  useOwlCarousel(".testimonial-carousel", {
    autoplay: false,
    smartSpeed: 1000,
    center: true,
    dots: false,
    loop: true,
    nav: true,
    navText: [
      '<i class="fas fa-chevron-left"></i>',
      '<i class="fas fa-chevron-right"></i>',
    ],
    responsive: {
      0: { items: 1 },
      768: { items: 2 },
    },
  });


  return (
    <div>
      <Seo
        title={null}
        description="SambaSports Youth Trust uses sports to empower youth, promote education, and build healthier communities in Kwale County, Kenya. Discover our programs, events, and how to get involved."
        path="/"
        structuredData={[ORGANIZATION, WEBSITE]}
      />
      {/* Carousel Start */}
      <div className="container-fluid p-0 mb-5">
        <div id="header-carousel" ref={headerCarouselRef} className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            {/* One slide per publication with hero: true (src/data/publications.js).
                The cover is shown as a document over a blurred copy of itself;
                both use the same file, so it downloads once. The first slide's
                cover is the LCP image and is preloaded in public/index.html. */}
            {HERO_PUBLICATIONS.map((p, i) => {
              const Title = i === 0 ? "h1" : "h2";
              return (
                <div className={`carousel-item pub-slide${i === 0 ? " active" : ""}`} key={p.slug}>
                  <img
                    className="pub-slide-bg"
                    src={coverSrc(p)}
                    width={p.cover.w}
                    height={p.cover.h}
                    alt=""
                    aria-hidden="true"
                    {...(i === 0 ? { fetchPriority: "high" } : { loading: "lazy" })}
                  />
                  <div className="carousel-caption">
                    <div className="container">
                      <div className="pub-slide-grid">
                        <div className="pub-slide-text">
                          <span className="pub-eyebrow pub-eyebrow-light"><i className="fas fa-book-open" aria-hidden="true" />{p.kind}</span>
                          <Title className="pub-slide-title text-white animated slideInDown">{p.title}</Title>
                          <p className="pub-slide-summary animated slideInDown">{p.summary}</p>
                          <Link className="hero-cta animated slideInDown" to={publicationPath(p)}>
                            <span>Read More<span className="visually-hidden">: {p.title}</span></span>
                            <span className="hero-cta-badge" aria-hidden="true">
                              <i className="fa fa-arrow-right" />
                              <i className="fa fa-arrow-right" />
                            </span>
                          </Link>
                        </div>
                        <div className="pub-slide-cover-wrap">
                          <img
                            className={`pub-slide-cover${p.landscape ? " is-landscape" : ""}`}
                            src={coverSrc(p)}
                            width={p.cover.w}
                            height={p.cover.h}
                            alt={p.coverAlt}
                            {...(i === 0 ? { fetchPriority: "high" } : { loading: "lazy" })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#header-carousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#header-carousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      {/* Carousel End */}
      {/* About Start */}
      <div className="container-xxl py-5 about-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="image-stack position-relative">
                {/* Portrait photo in a wide, fixed-height frame: anchor the crop at the top so faces aren't cut off. */}
                <img loading="lazy" className="main-image img-fluid w-100" src="/img/sdgs-mini-olympics-young-goalkeeper.webp" srcSet="/img/sdgs-mini-olympics-young-goalkeeper-560.webp 560w, /img/sdgs-mini-olympics-young-goalkeeper.webp 800w" sizes="(min-width: 1200px) 540px, (min-width: 992px) 460px, (min-width: 768px) 700px, calc(100vw - 32px)" alt="A SambaSports Youth Trust team member with a young goalkeeper at the SDGs Mini Olympics" width={800} height={916} style={{objectFit: 'cover', objectPosition: 'center top'}} />
                <div className="position-absolute top-0 end-0 floating-image-wrap">
                  <img loading="lazy" className="floating-image" src="/img/mohamed-mwachausa-award.webp" srcSet="/img/mohamed-mwachausa-award-200.webp 200w, /img/mohamed-mwachausa-award.webp 400w" sizes="180px" alt="Mohamed Mwachausa, Co-Founder and Executive Director, holding an award" width={400} height={402} style={{objectFit: 'cover'}} />
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">
              <div className="h-100">
                <span className="about-badge">✦ WHO WE ARE ✦</span>
                <h2 className="about-title">Inspiring Wellness And Influencing <span style={{color: '#d6240c'}}> Behavioral Transformation in Young People</span></h2>
                <div className="quote-card">
                  <i className="fas fa-quote-left text-danger me-2" style={{opacity: '0.5'}} />
                  <p className="quote-text">"We believe every young person deserves the chance to succeed, regardless of their background."</p>
                  <span className="quote-author">— MOHAMED MWACHAUSA Hsc, Co-Founder &amp; Executive Director</span>
                </div>
                <p className="about-description">SambaSports Youth Trust uses sports to empower youth, promote education, and build healthier communities in Kwale County and beyond. Through innovative programs and dedicated partnerships, we create lasting change for thousands of young people.</p>
                <div className="about-buttons">
                  <Link className="btn btn-outline-danger py-2 px-4" to="/about">
                    Learn More<span className="visually-hidden"> about who we are</span>
                    <i className="fa fa-arrow-right ms-2" />
                  </Link>
                  <Link className="btn btn-outline-danger py-2 px-4" to="/contact">
                    Contact Us
                    <i className="fa fa-envelope ms-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}
      {/* Team Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 500}}>
            <div className="d-inline-block rounded-pill bg-secondary text-primary py-1 px-3 mb-3">Leadership Structure</div>
            <h2 className="display-6 mb-5">Meet Our Able Leadership</h2>
          </div>
          <LeadershipGrid />
          {/* "Meet the full team" call to action: a preview stack of real team
              faces plus a head-count, so it's obvious what's behind the click. */}
          <div className="text-center mt-5 wow fadeInUp" data-wow-delay="0.1s">
            <Link className="team-cta d-inline-flex align-items-center rounded-pill bg-white shadow-sm hover-lift text-start" to="/team">
              <span className="team-cta-faces d-flex" aria-hidden="true">
                {TEAM.slice(0, 4).map((m) => (
                  <img key={m.img} loading="lazy" src={`/img/${m.img}`} srcSet={avatarSrcSet(m.img)} sizes="40px" alt="" width={40} height={40} className="rounded-circle" />
                ))}
                <span className="team-cta-more rounded-circle d-inline-flex align-items-center justify-content-center">+{TEAM.length - 4}</span>
              </span>
              <span className="ms-3 me-3">
                <span className="team-cta-title">Meet the Full Team</span>
                <span className="team-cta-sub small">The {TEAM.length} people behind our programs</span>
              </span>
              <span className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle team-cta-arrow">
                <i className="fa fa-arrow-right" />
              </span>
            </Link>
          </div>
        </div>
      </div>
      {/* Team End */}
      {/* Testimonial Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 500}}>
            <div className="d-inline-block rounded-pill bg-secondary text-danger py-1 px-3 mb-3">Testimonials</div>
            <h2 className="display-6 mb-5">Trusted By Thousands Of People And Nonprofits</h2>
          </div>
          <div className="owl-carousel testimonial-carousel wow fadeInUp" data-wow-delay="0.1s">
            <TestimonialItems />
          </div>
        </div>
      </div>
      {/* Testimonial End */}
      {/* Our Partners Start */}
      <div className="container-xxl py-5 key-partners wow fadeInUp" data-wow-delay="0.1s">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{maxWidth: 620}}>
            <span className="stories-eyebrow"><i className="fas fa-handshake" aria-hidden="true" />Partners &amp; Funders</span>
            <h2 className="display-6 mb-3">Our Partners</h2>
            <p className="mb-0">We are proud to work with organisations at home and around the world who share our belief in young people.</p>
          </div>
          <div className="owl-carousel logo-slider" aria-label="Our partners">
            {SLIDER_PARTNERS.map((p) => (
              <div className="logo-slide" key={p.name}>
                <div className="logo-slide-mark"><PartnerBadge partner={p} /></div>
                <p className="logo-slide-name">{p.name}</p>
              </div>
            ))}
          </div>
          <div className="key-partners-more">
            <p className="mb-0"><strong>{PARTNER_COUNT}</strong> partners across government, the UN, civil society, media, business and the arts</p>
            <Link className="book-cta" to="/partners">
              <span className="book-cta-icon" aria-hidden="true"><i className="fas fa-handshake" /></span>
              <span className="book-cta-text">View All Partners</span>
              <span className="book-cta-arrow" aria-hidden="true"><i className="fa fa-arrow-right" /></span>
            </Link>
          </div>
        </div>
      </div>
      {/* Our Partners End */}
    </div>
  );
}

export default Home;
