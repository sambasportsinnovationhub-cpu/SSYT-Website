import { Link } from "react-router-dom";
import useOwlCarousel from "../../hooks/useOwlCarousel";
import Seo from "../../components/Seo";

const TEAM = [
  { img: "media-coordinator.jpg", fallback: "team-1.jpg", name: "AMINA CHOMBO", role: "Media Head", bio: "Amina leads the media team with over 8 years of experience in photography, videography, and content production." },
  { img: "media-deputy.jpg", fallback: "team-2.jpg", name: "MWINYI OMAR", role: "Deputy Media Coordinator", bio: "Mwinyi specializes in graphic design and social media management. She creates visual content and manages our online presence." },
  { img: "photographer.jpg", fallback: "team-3.jpg", name: "Denis Andala", role: "Lead Photographer", bio: "James captures all our events with his professional camera. He specializes in sports photography and event coverage." },
  { img: "videographer.jpg", fallback: "team-4.jpg", name: "Rehema Ngalaa", role: "Lead Videographer", bio: "Rehema handles all video production including filming, editing, and documentary creation for the organization." },
  { img: "graphic-designer.jpg", fallback: "team-1.jpg", name: "Makthur Mahmoud", role: "Graphic Designer", bio: "Sarah creates stunning graphics for posters, banners, social media, and all visual communication materials." },
  { img: "content-creator.jpg", fallback: "team-2.jpg", name: "Juma Wasiya", role: "Content Creator", bio: "Eunice creates engaging content for our social media platforms and manages our online community." },
];

const SERVICES = [
  { icon: "fa-camera", title: "Photography", text: "Professional photography services for events, portraits, sports, and corporate functions. High-quality images delivered promptly." },
  { icon: "fa-video", title: "Videography", text: "Full video production including filming, editing, and post-production. Perfect for events, weddings, and corporate videos." },
  { icon: "fa-palette", title: "Graphic Design", text: "Custom graphic design services including logos, posters, banners, social media graphics, and branding materials." },
  { icon: "fa-film", title: "Documentary Production", text: "Professional documentary production telling compelling stories that capture the essence of your project or organization." },
];

const HIRE_SERVICES = [
  "Event Photography & Videography",
  "Graphic Design & Branding",
  "Documentary Production",
  "Social Media Content Creation",
  "Live Streaming Services",
  "Video Editing & Post-Production",
];

function Media() {
  useOwlCarousel(".team-carousel", {
    loop: true,
    margin: 30,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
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
      768: { items: 2, margin: 20 },
      992: { items: 3, margin: 30 },
    },
  });

  return (
    <div>
      <Seo
        title="Media Department"
        description="SambaSports Youth Trust's Media Department offers photography, videography, graphic design, and documentary production services, and covers our community events in Kwale County, Kenya."
        path="/departments/media"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Media Department</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><a className="text-white" href="#">Departments</a></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Media</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Department Team Section - Carousel/Slideshow */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ OUR TEAM ✦</span>
            <h2 className="display-6 mb-3">Media Department Team</h2>
            <p className="mx-auto" style={{maxWidth: 600}}>Meet the creative team behind our media and content production</p>
          </div>
          <div className="team-carousel owl-carousel">
            {TEAM.map((member) => (
              <div className="card border-0 rounded-4 shadow-sm h-100 text-center" key={member.name}>
                <div className="card-body pt-4">
                  <img loading="lazy" src={`/img/${member.img}`} alt={member.name} className="team-avatar rounded-circle mx-auto mb-3" style={{width: 64, height: 64, objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = `/img/${member.fallback}`; }} />
                  <h4 className="fs-5">{member.name}</h4>
                  <p className="text-danger small mb-2">{member.role}</p>
                  <p className="text-muted small">{member.bio}</p>
                  <div className="mt-2">
                    <a href="#" className="btn btn-sm btn-outline-danger me-1"><i className="fab fa-twitter" /></a>
                    <a href="#" className="btn btn-sm btn-outline-danger me-1"><i className="fab fa-instagram" /></a>
                    <a href="#" className="btn btn-sm btn-outline-danger"><i className="fas fa-envelope" /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Services We Offer Section */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ OUR SERVICES ✦</span>
            <h2 className="display-6 mb-3">What We Offer</h2>
            <p className="mx-auto" style={{maxWidth: 600}}>Professional media services for your events and projects</p>
          </div>
          <div className="row g-4">
            {SERVICES.map((service) => (
              <div className="col-md-6 col-lg-3" key={service.title}>
                <div className="card h-100 border-0 rounded-4 shadow-sm text-center hover-lift">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center justify-content-center bg-brand-cream rounded-circle mx-auto mb-3" style={{ width: 70, height: 70 }}>
                      <i className={`fas ${service.icon} fa-2x text-danger`} />
                    </div>
                    <h3 className="fs-5">{service.title}</h3>
                    <p className="text-muted small mb-0">{service.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Hire Our Services Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ HIRE US ✦</span>
              <h2 className="display-6 mb-3">Need Media Services?</h2>
              <p className="mb-4">We offer professional media services for your events, projects, and productions on a <strong>first-come, first-serve basis</strong>.</p>
              <div className="card border-0 rounded-4 shadow-sm p-4">
                <h3 className="fs-4"><i className="fas fa-camera-retro me-2 text-danger" /> Our Media Services</h3>
                <ul className="list-unstyled mb-4">
                  {HIRE_SERVICES.map((item) => (
                    <li className="mb-2" key={item}><i className="fas fa-check-circle text-danger me-2" />{item}</li>
                  ))}
                </ul>
                <div className="bg-brand-cream rounded-4 p-3 mb-4">
                  <i className="fas fa-clock me-2 text-danger" />
                  <strong>First Come, First Serve Basis</strong>
                  <p className="mb-0 mt-2 small">Limited availability. Book early to secure our services for your event.</p>
                </div>
                <Link className="btn btn-danger rounded-pill px-4 py-2 align-self-start" to="/contact">
                  <i className="fas fa-calendar-alt me-2" /> Hire Our Services
                </Link>
                <p className="mt-3 small mb-0">Contact us for pricing and availability</p>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="position-relative">
                <img loading="lazy" src="/img/media-equipment.jpg" alt="Media Equipment" className="img-fluid rounded-4 shadow" style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = '/img/carousel-1.jpg'; }} />
                <div className="position-absolute bottom-0 end-0 bg-danger text-white p-3 rounded-4 m-3" style={{maxWidth: 200}}>
                  <i className="fas fa-camera fa-2x mb-2" />
                  <h5 className="text-white mb-0">Professional Gear</h5>
                  <small>Canon, Sony, DJI Equipment</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Button to Events Page */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center wow fadeInUp" data-wow-delay="0.1s">
              <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ OUR WORK ✦</span>
              <h2 className="display-6 mb-3">See Our Video Portfolio</h2>
              <p className="mb-4">Check out the events we've covered and videos produced by our media department</p>
              <Link className="btn btn-danger rounded-pill px-4 py-2" to="/events">
                <i className="fab fa-youtube me-2" /> View Our Videos on Events Page
                <i className="fas fa-arrow-right ms-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Call to Action */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center wow fadeInUp" data-wow-delay="0.1s">
              <div className="rounded-4 p-5 bg-brand-gradient-green">
                <h2 className="mb-3 text-white">Ready to Work With Us?</h2>
                <p className="mb-4 text-white-50">Let us capture your special moments with our professional media services</p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link className="btn btn-danger rounded-pill px-4 py-2" to="/contact">
                    <i className="fas fa-phone-alt me-2" /> Contact Us Today
                  </Link>
                  <Link className="btn btn-outline-light py-2 px-4" to="/contact">
                    <i className="fas fa-envelope me-2" /> Get a Quote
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

export default Media;
