import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function Service() {
  return (
    <div>
      <Seo
        title="Our Services"
        description="Book Samba Sound event sound system rental, professional event documentation, and consultancy in mentorship, training and capacity building from SambaSports Youth Trust in Kwale County, Kenya."
        path="/service"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Our Services</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Services</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Service Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 500}}>
            <img loading="lazy" src="/img/SAMBASOUND LOGO.jpg" alt="Samba Sound" className="img-fluid mb-3" style={{maxHeight: 70, width: 'auto'}} />
            <h2 className="display-6 mb-5">Professional Services For Your Events &amp; Needs</h2>
          </div>
          <div className="row g-4 justify-content-center">
            {/* Service 1: Samba Sound */}
            <div className="col-lg-4 col-md-6">
              <div className="service-item bg-white text-center h-100 p-4 p-xl-5 d-flex flex-column">
                <h4 className="mb-3">Samba Sound</h4>
                <p className="mb-4">Professional sound system rental for events, concerts, and community gatherings. High-quality audio equipment with experienced technicians.</p>
                <Link className="book-cta" to="/booking?service=samba-sound" aria-label="Book Now: Samba Sound">
                  <span className="book-cta-icon" aria-hidden="true"><i className="fas fa-headphones" /></span>
                  <span className="book-cta-text">Book Now</span>
                  <span className="book-cta-arrow" aria-hidden="true"><i className="fa fa-arrow-right" /></span>
                </Link>
              </div>
            </div>
            {/* Service 2: Event Documentation */}
            <div className="col-lg-4 col-md-6">
              <div className="service-item bg-white text-center h-100 p-4 p-xl-5 d-flex flex-column">
                <h4 className="mb-3">Event Documentation</h4>
                <p className="mb-4">Professional media coverage including photography, videography, and corporate documentaries. Capturing your special moments with creativity and excellence.</p>
                <Link className="book-cta" to="/booking?service=event-documentation" aria-label="Book Now: Event Documentation">
                  <span className="book-cta-icon" aria-hidden="true"><i className="fas fa-camera" /></span>
                  <span className="book-cta-text">Book Now</span>
                  <span className="book-cta-arrow" aria-hidden="true"><i className="fa fa-arrow-right" /></span>
                </Link>
              </div>
            </div>
            {/* Service 3: Consultancy */}
            <div className="col-lg-4 col-md-6">
              <div className="service-item bg-white text-center h-100 p-4 p-xl-5 d-flex flex-column">
                <h4 className="mb-1">Consultancy</h4>
                <p className="text-brand-red fw-semibold small mb-3">Mentorship, Training &amp; Capacity Building</p>
                <p className="mb-4">Mentorship, training and capacity-building sessions for schools, organisations, community groups and sports teams, drawing on our experience in mentorship, life skills and sport for development.</p>
                <Link className="book-cta" to="/booking?service=consultancy" aria-label="Book Now: Consultancy">
                  <span className="book-cta-icon" aria-hidden="true"><i className="fas fa-chalkboard-teacher" /></span>
                  <span className="book-cta-text">Book Now</span>
                  <span className="book-cta-arrow" aria-hidden="true"><i className="fa fa-arrow-right" /></span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Service End */}
    </div>
  );
}

export default Service;
