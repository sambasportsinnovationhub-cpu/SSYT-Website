import { Link } from "react-router-dom";
import { SOCIAL_LINKS } from "../data/social";

const EXPLORE = [
  { to: "/about", label: "About Us" },
  { to: "/strategic-plan", label: "Strategic Plan" },
  { to: "/programs", label: "Programs" },
  { to: "/service", label: "Our Services" },
  { to: "/booking", label: "Book a Service" },
  { to: "/events", label: "Events" },
  { to: "/team", label: "Our Team" },
  { to: "/testimonial", label: "Testimonials" },
  { to: "/partners", label: "Our Partners" },
  { to: "/contact", label: "Contact Us" },
];

const PROJECTS = [
  { to: "/projects/amka", label: "AMKA" },
  { to: "/projects/english-access", label: "English Access" },
  { to: "/projects/shared-futures", label: "Shared Futures" },
  { to: "/projects/greenminds-youth-initiative", label: "Greenminds Youth Initiative" },
  { to: "/projects/wahapa-hapa-waste-management", label: "Wahapa Hapa Waste Management" },
];

function Footer() {
  return (
    <div className="footer mt-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="container-fluid text-white-50 pt-5">
        <div className="container py-5">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-4 col-md-6">
              <img loading="lazy" src="/img/sambasports-logo.webp" srcSet="/img/sambasports-logo-200.webp 200w, /img/sambasports-logo-380.webp 380w, /img/sambasports-logo.webp 500w" sizes="(max-width: 767.98px) 130px, 190px" alt="SambaSports Youth Trust" className="img-fluid mb-4 footer-logo" width={220} height={73} style={{ maxWidth: "190px", height: "auto", aspectRatio: "500 / 165" }} />
              <p>We are a youth-focused trust using sports to empower, educate, and uplift communities across Kenya.</p>
              <p className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>Kombani, Kwale, Kenya</p>
              <p className="mb-2"><i className="fa fa-phone-alt me-3"></i>+254 793 834 390</p>
              <p className="mb-4"><i className="fa fa-envelope me-3"></i>info@sambasportsyouth.org</p>
              <div className="d-flex pt-2">
                {SOCIAL_LINKS.map(({ label, href, icon }) => (
                  <a key={href} className="btn btn-square me-1" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                    <i className={icon} aria-hidden="true"></i>
                  </a>
                ))}
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <h5 className="text-light mb-4">Explore</h5>
              {EXPLORE.map((link) => (
                <Link key={link.to} className="btn btn-link" to={link.to}>{link.label}</Link>
              ))}
            </div>
            <div className="col-lg-4 col-md-6">
              <h5 className="text-light mb-4">Our Projects</h5>
              {PROJECTS.map((p) => (
                <Link key={p.to} className="btn btn-link" to={p.to}>{p.label}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="copyright">
          <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-center text-md-start">
            <div>
              &copy; {new Date().getFullYear()} <Link to="/">SambaSports Youth Trust</Link>. All Rights Reserved.
            </div>
            <div className="footer-legal">
              <Link to="/terms">Terms &amp; Conditions</Link>
              <span className="mx-2" aria-hidden="true">·</span>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
