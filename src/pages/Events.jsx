import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function Events() {
  return (
    <div>
      <Seo
        title="Events"
        description="Explore SambaSports Youth Trust's flagship annual events, including the SDGs Mini Olympics, Diani Beach Zero Plastic Festival, and the Samba Youth Empowerment Contest in Kwale County, Kenya."
        path="/events"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Our Events</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Events</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Events Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 600}}>
            <div className="d-inline-block rounded-pill bg-secondary text-danger py-1 px-3 mb-3">Annual Events</div>
            <h2 className="display-6 mb-5">Join Our Flagship Annual Events</h2>
            <p className="mb-0">Be part of transformative experiences that empower youth, protect our environment, and celebrate talent.</p>
          </div>
          <div className="row g-4">
            {/* Event 1: SDGs Mini Olympics */}
            <div className="col-lg-4 col-md-6">
              <div className="event-card bg-white rounded overflow-hidden shadow-sm h-100 position-relative">
                <div className="event-badge">Annual Event</div>
                <img loading="lazy" className="img-fluid w-100" src="/img/event-olympics.jpg" alt="SDGs Mini Olympics" style={{height: 220, objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = '/img/carousel-1.jpg'; }} />
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="event-duration"><i className="fa fa-calendar me-1" /> 5 Days Event</span>
                    <small className="text-danger"><i className="fa fa-map-marker-alt me-1" /> Kwale County</small>
                  </div>
                  <h4 className="mb-3">SDGs Mini Olympics</h4>
                  <p className="text-muted mb-3">A five-day sports extravaganza promoting the Sustainable Development Goals through athletics, team sports, and educational workshops for youth across the region.</p>
                  <div className="mt-3">
                    <a href="#" className="btn btn-outline-danger py-2 px-4 w-100">
                      Learn More
                      <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                        <i className="fa fa-arrow-right" />
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* Event 2: Diani Beach Zero Plastic Pollution Festival */}
            <div className="col-lg-4 col-md-6">
              <div className="event-card bg-white rounded overflow-hidden shadow-sm h-100 position-relative">
                <div className="event-badge">Annual Event</div>
                <img loading="lazy" className="img-fluid w-100" src="/img/event-beach-cleanup.jpg" alt="Diani Beach Zero Plastic Festival" style={{height: 220, objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = '/img/carousel-2.jpg'; }} />
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="event-duration"><i className="fa fa-calendar me-1" /> 4 Days Event</span>
                    <small className="text-danger"><i className="fa fa-map-marker-alt me-1" /> Diani Beach</small>
                  </div>
                  <h4 className="mb-3">Diani Beach Zero Plastic Pollution Festival</h4>
                  <p className="text-muted mb-3">A four-day environmental action festival featuring beach cleanups, plastic waste art exhibitions, upcycling workshops, and community awareness campaigns.</p>
                  <div className="mt-3">
                    <a href="#" className="btn btn-outline-danger py-2 px-4 w-100">
                      Learn More
                      <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                        <i className="fa fa-arrow-right" />
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* Event 3: Mr & Ms Samba Youth Empowerment Contest (Pageant) */}
            <div className="col-lg-4 col-md-6">
              <div className="event-card bg-white rounded overflow-hidden shadow-sm h-100 position-relative">
                <div className="event-badge">Annual Event</div>
                <img loading="lazy" className="img-fluid w-100" src="/img/event-pageant.jpg" alt="Mr & Ms Samba Pageant" style={{height: 220, objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = '/img/carousel-1.jpg'; }} />
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="event-duration"><i className="fa fa-calendar me-1" /> 40-Day Bootcamp + Crowning</span>
                    <small className="text-danger"><i className="fa fa-map-marker-alt me-1" /> Kwale County</small>
                  </div>
                  <h4 className="mb-3">Mr &amp; Ms Samba Youth Empowerment Contest</h4>
                  <p className="text-muted mb-3">A transformative 40-day residential bootcamp focused on leadership, talent development, and life skills, culminating in a spectacular crowning gala night.</p>
                  <div className="mt-3">
                    <a href="#" className="btn btn-outline-danger py-2 px-4 w-100">
                      Learn More
                      <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                        <i className="fa fa-arrow-right" />
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Upcoming Events Notice */}
          <div className="row mt-5 pt-4">
            <div className="col-12 text-center wow fadeInUp" data-wow-delay="0.7s">
              <div className="bg-light rounded p-5">
                <h3 className="mb-3">Want to Participate or Sponsor?</h3>
                <p className="mb-4">Get involved in our upcoming events as a participant, volunteer, or sponsor. Contact us for more information.</p>
                <Link className="btn btn-outline-danger py-2 px-4 me-2" to="/contact">
                  Contact Us
                  <div className="d-inline-flex btn-sm-square bg-white text-danger rounded-circle ms-2">
                    <i className="fa fa-arrow-right" />
                  </div>
                </Link>
                <Link className="btn btn-outline-danger py-2 px-4" to="/donate">
                  Support Our Events
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Events End */}
    </div>
  );
}

export default Events;
