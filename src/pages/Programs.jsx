import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import BankDetails from "../components/BankDetails";

const DEPARTMENTS = [
  { to: "/departments/sports", icon: "fa-futbol", title: "Sports", text: "Youth sports development, tournaments, and talent identification across football, athletics, and basketball." },
  { to: "/departments/media", icon: "fa-camera-retro", title: "Media", text: "Photography, videography, graphic design, and documentary production for our programs and the community." },
  { to: "/departments/digital-innovation", icon: "fa-laptop-code", title: "Digital Innovation & IT", text: "Coding, robotics, animation, and graphic design skills training, plus our community mini library." },
  { to: "/departments/climate-action", icon: "fa-leaf", title: "Climate Action", text: "Our environmental and climate justice work with young people in Kwale County." },
  { to: "/departments/gender-special-programs", icon: "fa-hands-helping", title: "Gender & Special Programs", text: "Programs championing gender equity and diversity within our youth community." },
  { to: "/departments/admin", icon: "fa-users-cog", title: "Admin", text: "The team coordinating operations and support across all of our departments." },
];

const PROJECTS = [
  { to: "/projects/amka", title: "AMKA" },
  { to: "/projects/english-access", title: "English Access" },
  { to: "/projects/shared-futures", title: "Shared Futures" },
  { to: "/projects/greenminds-youth-initiative", title: "Greenminds Youth Initiative" },
  { to: "/projects/wahapa-hapa-waste-management", title: "Wahapa Hapa Waste Management" },
];

function Programs() {
  return (
    <div>
      <Seo
        title="Our Programs"
        description="Explore SambaSports Youth Trust's programs: Sports, Media, Digital Innovation & IT, Climate Action, Gender & Special Programs, and our featured community projects in Kwale County, Kenya."
        path="/programs"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Programs</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Programs</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Intro */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 700}}>
            <h2 className="display-6 mb-3">Sports for Development</h2>
            <p>Our programs run on the Sports for Development (S4D) model - integrating sports, arts, mentorship, life skills training, and value-based education to create transformative opportunities for young people across Kwale County.</p>
          </div>
        </div>
      </div>

      {/* Departments */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <h2 className="display-6 mb-3">Our Programs</h2>
            <p className="mx-auto" style={{maxWidth: 600}}>Six departments carry out our day-to-day program work</p>
          </div>
          <div className="row g-4">
            {DEPARTMENTS.map((d) => (
              <div className="col-md-6 col-lg-4" key={d.to}>
                <Link to={d.to} className="text-decoration-none">
                  <div className="card h-100 border-0 rounded-4 shadow-sm text-center hover-lift">
                    <div className="card-body p-4">
                      <div className="d-flex align-items-center justify-content-center bg-brand-cream rounded-circle mx-auto mb-3" style={{ width: 70, height: 70 }}>
                        <i className={`fas ${d.icon} fa-2x text-danger`} />
                      </div>
                      <h3 className="fs-5 text-dark">{d.title}</h3>
                      <p className="text-muted small mb-0">{d.text}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <h2 className="display-6 mb-3">Featured Projects</h2>
            <p className="mx-auto" style={{maxWidth: 600}}>Community initiatives run alongside our core departments</p>
          </div>
          <div className="row g-3 justify-content-center">
            {PROJECTS.map((p) => (
              <div className="col-auto" key={p.to}>
                <Link to={p.to} className="btn btn-outline-danger rounded-pill px-4 py-2">
                  {p.title}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center wow fadeInUp" data-wow-delay="0.1s">
              <div className="rounded-4 p-5 bg-brand-gradient-green">
                <h2 className="mb-3 text-white">Want to Get Involved?</h2>
                <p className="mb-4 text-white-50">Volunteer, mentor, partner with us, join a program or support our work. Choose the way that suits you.</p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link className="btn btn-danger rounded-pill px-4 py-2" to="/get-involved">
                    <i className="fas fa-hands-helping me-2" /> Get Involved
                  </Link>
                  <Link className="btn btn-outline-light rounded-pill px-4 py-2" to="/donate">
                    <i className="fas fa-hand-holding-heart me-2" /> Support Our Work
                  </Link>
                </div>
                <BankDetails compact className="mt-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Programs;
