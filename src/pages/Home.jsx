import { Link } from "react-router-dom";
import useOwlCarousel from "../hooks/useOwlCarousel";
import useBootstrapCarousel from "../hooks/useBootstrapCarousel";
import Seo, { SITE_URL } from "../components/Seo";

// NGO is the accurate schema.org type for a youth trust (not a commercial
// business), but it still carries the address/phone/geo fields search
// engines use to show local-business-style results (map card, contact info).
const ORG_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "SambaSports Youth Trust",
  alternateName: "SambaSports",
  url: SITE_URL,
  logo: `${SITE_URL}/img/sambasports-logo.jpg`,
  image: `${SITE_URL}/img/og-image.jpg`,
  description: "SambaSports Youth Trust is a youth-focused non-profit using Sports for Development (S4D) to empower, educate, and uplift communities in Kwale County, Kenya.",
  email: "info@sambasportsyouth.org",
  telephone: "+254793834390",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kombani",
    addressLocality: "Kwale",
    addressCountry: "KE",
  },
  sameAs: [
    "https://www.facebook.com/YouthSambaSports",
    "https://x.com/Samba4Youth",
    "https://www.youtube.com/@sambasportsyouthagenda",
    "https://www.instagram.com/samba4youth",
  ],
};

function Home() {
  const headerCarouselRef = useBootstrapCarousel();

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

  useOwlCarousel(".partner-carousel", {
    loop: true,
    margin: 30,
    autoplay: false,
    smartSpeed: 800,
    center: true,
    nav: true,
    navText: [
      '<i class="fas fa-chevron-left"></i>',
      '<i class="fas fa-chevron-right"></i>',
    ],
    dots: true,
    responsive: {
      0: { items: 1, margin: 15 },
      576: { items: 3, margin: 20 },
      768: { items: 3, margin: 25 },
      992: { items: 5, margin: 30 },
      1200: { items: 5, margin: 30 },
    },
  });

  return (
    <div>
      <Seo
        title={null}
        description="SambaSports Youth Trust uses sports to empower youth, promote education, and build healthier communities in Kwale County, Kenya. Discover our programs, events, and how to get involved."
        path="/"
        structuredData={ORG_STRUCTURED_DATA}
      />
      {/* Carousel Start */}
      <div className="container-fluid p-0 mb-5">
        <div id="header-carousel" ref={headerCarouselRef} className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img className="w-100" src="/img/HQ image.jpg" alt="SambaSports Youth Trust headquarters" />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row justify-content-center">
                    <div className="col-lg-7 pt-5">
                      <h1 className="display-4 text-white mb-3 animated slideInDown">Coloring The World Of Young People</h1>
                      <p className="fs-5 text-white-50 mb-5 animated slideInDown">We help young people discover their potential through sports and community development.</p>
                      <Link className="btn btn-outline-danger py-2 px-3 animated slideInDown" to="/about">
                        Learn More
                        <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                          <i className="fa fa-arrow-right" />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img loading="lazy" className="w-100" src="/img/carousel-2.jpg" alt="SambaSports Youth Trust community" />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row justify-content-center">
                    <div className="col-lg-7 pt-5">
                      <h2 className="display-4 text-white mb-3 animated slideInDown">Agency For Change</h2>
                      <p className="fs-5 text-white-50 mb-5 animated slideInDown">Together we can create lasting change for young people.</p>
                      <Link className="btn btn-outline-danger py-2 px-3 animated slideInDown" to="/about">
                        Learn More
                        <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                          <i className="fa fa-arrow-right" />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
                <img loading="lazy" className="main-image img-fluid w-100" src="/img/samba reception.jpeg" alt="SambaSports Youth" style={{objectFit: 'cover'}} />
                <div className="position-absolute top-0 end-0 floating-image-wrap">
                  <img loading="lazy" className="floating-image" src="/img/Mohamed Mwachausa.jpg" alt="Community Impact" style={{objectFit: 'cover'}} />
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
                    Learn More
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
          <div className="row g-4">
            {[
              { img: "Mohamed Mwachausa.jpg", name: "MOHAMED MWACHAUSA Hsc", role: "EXECUTIVE DIRECTOR", fb: "https://www.facebook.com/mmwachausa" },
              { img: "khakim mwatondo.jpg", name: "KHAKIM MWATONDO", role: "DEPUTY EXECUTIVE DIRECTOR", fb: "#!" },
              { img: "omar mwandaro.jpg", name: "OMAR MWANDARO", role: "FINANCE MANAGER", fb: "#!" },
              { img: "Cephas Juma.jpg", name: "CEPHAS JUMA", role: "PROGRAMS COORDINATOR", fb: "#!" },
            ].map((leader) => (
              <div className="col-lg-3 col-md-6" key={leader.name}>
                <div className="card h-100 border-0 rounded-4 shadow-sm text-center hover-lift">
                  <div className="card-body pt-4">
                    <img loading="lazy" className="team-avatar rounded-circle mx-auto mb-3" src={`/img/${leader.img}`} alt={leader.name} style={{ width: 64, height: 64, objectFit: "cover" }} />
                    <h5>{leader.name}</h5>
                    <p className="text-danger">{leader.role}</p>
                    <div className="d-flex justify-content-center gap-2">
                      <a className="btn btn-square btn-outline-danger" href={leader.fb}><i className="fab fa-facebook-f" /></a>
                      <a className="btn btn-square btn-outline-danger" href="#!"><i className="fab fa-twitter" /></a>
                      <a className="btn btn-square btn-outline-danger" href="#!"><i className="fab fa-instagram" /></a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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
            <div className="testimonial-item text-center">
              <div className="testimonial-avatar-placeholder rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: 100, height: 100}} role="img" aria-label={`Portrait placeholder for $' + alt + '`}>
                <i className="fas fa-user" aria-hidden="true" />
              </div>
              <div className="testimonial-text rounded text-center p-4">
                <p>You guys are exceptional in your youth Empowerment work through Sports. You have creatively used Sports, Fun and Games to influence youth to dream positively again.</p>
                <h5 className="mb-1">Joe Smith</h5>
                <span className="fst-italic">Manager, SHIFT, USA</span>
              </div>
            </div>
            <div className="testimonial-item text-center">
              <div className="testimonial-avatar-placeholder rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: 100, height: 100}} role="img" aria-label={`Portrait placeholder for $' + alt + '`}>
                <i className="fas fa-user" aria-hidden="true" />
              </div>
              <div className="testimonial-text rounded text-center p-4">
                <p>I travel all the way from Mombasa to come to Kwale County, just to witness what SambaSports is doing with the young generation! For us in Mombasa County, we are jealous of what Mohamed Mwachausa is doing to Kwale community, transforming the lives of vulnerable youth through SambaSports. We see SambaSports as a mentorship hub, guiding youth to possibilities of rising to their dreams.</p>
                <h5 className="mb-1">Hon. Athman Mwamwiri</h5>
                <span className="fst-italic">Mombasa County Assembly member</span>
              </div>
            </div>
            <div className="testimonial-item text-center">
              <div className="testimonial-avatar-placeholder rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: 100, height: 100}} role="img" aria-label={`Portrait placeholder for $' + alt + '`}>
                <i className="fas fa-user" aria-hidden="true" />
              </div>
              <div className="testimonial-text rounded text-center p-4">
                <p>SambaSports feels like home! I can't imagine going back to Durban, South Africa, after all this fun and excitement with the youth in the field. Your home based approach, care and humility makes them feel like a family. You truly give them a purpose for their existence. Kudos SambaSports.</p>
                <h5 className="mb-1">Nasiphi Nas Kafu</h5>
                <span className="fst-italic">Director, PeacePlayers, South Africa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Testimonial End */}
      {/* Partners Carousel/Slideshow Start */}
      <div className="container-xxl py-5 bg-light wow fadeInUp" data-wow-delay="0.1s">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{maxWidth: 500}}>
            <div className="d-inline-block rounded-pill bg-secondary text-danger py-1 px-3 mb-3">Our Supporters</div>
            <h2 className="display-6 mb-5">Key Partners &amp; Funders</h2>
            <p className="text-muted">We are proud to work with these amazing organizations</p>
          </div>
          <div className="partner-carousel owl-carousel">
            {/* Partner 1 */}
            <div className="partner-item">
              <img loading="lazy" src="/img/fazil chinoy.jpg" alt="Fazil Chinoy Fellowship" className="partner-logo" style={{maxHeight: 80, width: 'auto', margin: '0 auto'}} />
              <p className="partner-name">Fazil Chinoy Fellowship</p>
            </div>
            {/* Partner 2 */}
            <div className="partner-item">
              <img loading="lazy" src="/img/green_minds-removebg-preview.png" alt="Green Minds Youth Initiative" className="partner-logo" style={{maxHeight: 80, width: 'auto', margin: '0 auto'}} />
              <p className="partner-name">Green Minds Youth Initiative</p>
            </div>
            {/* Partner 3 */}
            <div className="partner-item">
              <img loading="lazy" src="/img/kwale county .jpg" alt="Kwale County Government" className="partner-logo" style={{maxHeight: 80, width: 'auto', margin: '0 auto'}} />
              <p className="partner-name">Kwale County Government</p>
            </div>
            {/* Partner 4 */}
            <div className="partner-item">
              <img loading="lazy" src="/img/government-of-kenya-emblem-gok-logo-png_seeklogo-318197.webp" alt="Government of Kenya" className="partner-logo" style={{maxHeight: 80, width: 'auto', margin: '0 auto'}} />
              <p className="partner-name">Government of Kenya</p>
            </div>
            {/* Partner 5 */}
            <div className="partner-item">
              <img loading="lazy" src="/img/partner-placeholder-5.png" alt="Amkeni Foundation" className="partner-logo" style={{maxHeight: 80, width: 'auto', margin: '0 auto'}} onError={(e) => { e.target.style.display = 'none'; }} />
              <p className="partner-name">Amkeni Foundation</p>
            </div>
            {/* Partner 6 */}
            <div className="partner-item">
              <img loading="lazy" src="/img/partner-placeholder-6.png" alt="UNDP" className="partner-logo" style={{maxHeight: 80, width: 'auto', margin: '0 auto'}} onError={(e) => { e.target.style.display = 'none'; }} />
              <p className="partner-name">UNDP Kenya</p>
            </div>
            {/* Partner 7 */}
            <div className="partner-item">
              <img loading="lazy" src="/img/partner-placeholder-7.png" alt="UNICEF" className="partner-logo" style={{maxHeight: 80, width: 'auto', margin: '0 auto'}} onError={(e) => { e.target.style.display = 'none'; }} />
              <p className="partner-name">UNICEF</p>
            </div>
            {/* Partner 8 */}
            <div className="partner-item">
              <img loading="lazy" src="/img/partner-placeholder-8.png" alt="USAID" className="partner-logo" style={{maxHeight: 80, width: 'auto', margin: '0 auto'}} onError={(e) => { e.target.style.display = 'none'; }} />
              <p className="partner-name">USAID</p>
            </div>
          </div>
          <div className="text-center mt-5">
            <Link className="btn btn-outline-danger py-2 px-4" to="/partners">View All Partners <i className="fa fa-arrow-right ms-2" /></Link>
          </div>
        </div>
      </div>
      {/* Partners Carousel/Slideshow End */}
    </div>
  );
}

export default Home;
