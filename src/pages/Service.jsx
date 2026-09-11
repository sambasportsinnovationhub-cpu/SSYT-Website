import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function Service() {
  return (
    <div>
      <Seo
        title="Our Services"
        description="Book Samba Sound event sound system rental, events hire & catering, and professional event documentation from SambaSports Youth Trust in Kwale County, Kenya."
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
              <div className="service-item bg-white text-center h-100 p-4 p-xl-5">
                <img loading="lazy" className="img-fluid mb-4" src="/img/SAMBASOUND LOGO.jpg" alt="Samba Sound" style={{maxHeight: 80, width: 'auto'}} />
                <h4 className="mb-3">Samba Sound</h4>
                <p className="mb-4">Professional sound system rental for events, concerts, and community gatherings. High-quality audio equipment with experienced technicians.</p>
                <Link className="btn btn-outline-danger px-3" to="/contact">
                  Book Now
                  <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                    <i className="fa fa-arrow-right" />
                  </div>
                </Link>
              </div>
            </div>
            {/* Service 2: Events Hire & Catering */}
            <div className="col-lg-4 col-md-6">
              <div className="service-item bg-white text-center h-100 p-4 p-xl-5">
                <img loading="lazy" className="img-fluid mb-4" src="/img/icon-catering.png" alt="Events Hire & Catering" style={{maxHeight: 80, width: 'auto'}} onError={(e) => { e.target.style.display = 'none'; }} />
                <h4 className="mb-3">Events Hire &amp; Catering</h4>
                <p className="mb-4">Full-service event planning, equipment hire (tents, chairs, tables), and delicious catering for weddings, corporate events, and parties.</p>
                <Link className="btn btn-outline-danger px-3" to="/contact">
                  Book Now
                  <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                    <i className="fa fa-arrow-right" />
                  </div>
                </Link>
              </div>
            </div>
            {/* Service 3: Event Documentation (NEW) */}
            <div className="col-lg-4 col-md-6">
              <div className="service-item bg-white text-center h-100 p-4 p-xl-5">
                <img loading="lazy" className="img-fluid mb-4" src="/img/icon-documentation.png" alt="Event Documentation" style={{maxHeight: 80, width: 'auto'}} onError={(e) => { e.target.style.display = 'none'; }} />
                <h4 className="mb-3">Event Documentation</h4>
                <p className="mb-4">Professional media coverage including photography, videography, and corporate documentaries. Capturing your special moments with creativity and excellence.</p>
                <Link className="btn btn-outline-danger px-3" to="/contact">
                  Book Now
                  <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                    <i className="fa fa-arrow-right" />
                  </div>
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
