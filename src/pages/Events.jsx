import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import BankDetails from "../components/BankDetails";
import FacebookCta from "../components/FacebookCta";
import { EVENTS, eventPhotoSrc } from "../data/events";

function Events() {
  return (
    <div>
      <Seo
        title="Events"
        description="Explore SambaSports Youth Trust's events - the SDGs Mini Olympics, the Diani Beach Zero Plastic Pollution Festival and the Mr & Ms Samba Youth Empowerment Contest - and browse photo galleries from each in Kwale County, Kenya."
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
            <h2 className="display-6 mb-4">Where Sport, Purpose and Community Come Together</h2>
            <p className="mb-0">Be part of transformative experiences that empower youth, protect our environment, and celebrate talent. Tap Learn More to step inside each event through its photo gallery.</p>
          </div>
          <div className="row g-4">
            {EVENTS.map((event) => {
              const cover = event.photos[0];
              return (
                <div className="col-lg-4 col-md-6" key={event.slug}>
                  <div className="event-card bg-white rounded overflow-hidden shadow-sm h-100 d-flex flex-column">
                    <img
                      loading="lazy"
                      className="img-fluid w-100"
                      src={eventPhotoSrc(event.slug, cover.n, true)}
                      width={cover.tw}
                      height={cover.th}
                      alt={cover.alt}
                      style={{ height: 220, objectFit: "cover", objectPosition: event.coverPosition }}
                    />
                    <div className="p-4 d-flex flex-column" style={{ flexGrow: 1 }}>
                      <h3 className="h4 mb-3">{event.title}</h3>
                      <p className="text-muted mb-3">{event.summary}</p>
                      <div className="pt-2" style={{ marginTop: "auto" }}>
                        <Link to={`/events/${event.slug}`} className="event-cta" aria-label={`Learn more: view the ${event.title} photo gallery`}>
                          <span className="event-cta-icon" aria-hidden="true"><i className="fa fa-camera" /></span>
                          <span className="event-cta-text">
                            Learn More
                          </span>
                          <span className="event-cta-arrow" aria-hidden="true"><i className="fa fa-arrow-right" /></span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="row mt-5">
            <div className="col-12 wow fadeInUp" data-wow-delay="0.5s">
              <FacebookCta title="See More on Facebook" text="Follow our Facebook page for photos, videos and news from our latest events." />
            </div>
          </div>
          {/* Upcoming Events Notice */}
          <div className="row mt-5 pt-4">
            <div className="col-12 text-center wow fadeInUp" data-wow-delay="0.7s">
              <div className="bg-light rounded p-5">
                <h3 className="mb-3">Want to Participate or Sponsor?</h3>
                <p className="mb-4">Get involved in our upcoming events as a participant, volunteer, or sponsor. Tell us how you'd like to take part.</p>
                <Link className="btn btn-outline-danger py-2 px-4 me-2" to="/get-involved">
                  Get Involved
                  <div className="d-inline-flex btn-sm-square bg-white text-danger rounded-circle ms-2">
                    <i className="fa fa-arrow-right" />
                  </div>
                </Link>
                <Link className="btn btn-outline-danger py-2 px-4" to="/donate">
                  Support Our Events
                </Link>
                <BankDetails compact className="mt-4" />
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
