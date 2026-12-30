import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Seo from "../components/Seo";

const CONTACT_EMAIL = "info@sambasportsyouth.org";
const CONTACT_PHONE = "+254 793 834 390";

// The services that can be booked. `id` is also the ?service= value the
// Services page's "Book Now" buttons link with, so the right one is
// pre-selected on arrival.
const SERVICES = [
  {
    id: "samba-sound",
    icon: "fa-volume-up",
    title: "Samba Sound",
    text: "Sound system rental with experienced technicians for events, concerts, and community gatherings.",
  },
  {
    id: "event-documentation",
    icon: "fa-camera",
    title: "Event Documentation",
    text: "Photography, videography, and corporate documentaries to capture your event.",
  },
  {
    id: "consultancy",
    icon: "fa-chalkboard-teacher",
    title: "Consultancy",
    text: "Mentorship, training and capacity-building sessions for your school, organisation, group or team.",
  },
];

const STEPS = [
  { icon: "fa-hand-pointer", title: "Choose a service", text: "Pick Samba Sound, Event Documentation, Consultancy, or more than one." },
  { icon: "fa-calendar-alt", title: "Tell us about your event or session", text: "Date, venue, and roughly how many guests or participants to expect." },
  { icon: "fa-check-circle", title: "We confirm availability", text: "Bookings are handled on a first-come, first-served basis." },
];

// Front end only for now: the form isn't connected to anything yet (see
// ROADMAP-booking.md). Submitting it goes to the /booking/coming-soon
// placeholder rather than pretending a request was sent. noindex until the
// booking flow actually works, so search engines don't send people to a form
// that can't take a booking yet.
function Booking() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requested = searchParams.get("service");
  const [selected, setSelected] = useState(() =>
    SERVICES.some((s) => s.id === requested) ? [requested] : []
  );

  const toggleService = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/booking/coming-soon");
  };

  return (
    <div>
      <Seo
        title="Book a Service"
        description="Request a booking for Samba Sound sound system rental, Event Documentation or Consultancy (mentorship, training and capacity building) from SambaSports Youth Trust in Kwale County, Kenya."
        path="/booking"
        noindex
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Book a Service</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/service">Services</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Book a Service</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Booking Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5">
            {/* Booking form */}
            <div className="col-lg-8 wow fadeIn" data-wow-delay="0.1s">
              <div className="d-inline-block rounded-pill bg-secondary text-danger py-1 px-3 mb-3">Booking Request</div>
              <h2 className="display-6 mb-4">Tell Us What You Need</h2>
              <div className="bg-brand-cream border-start-4 border-brand-red rounded p-3 mb-4">
                <p className="mb-0">
                  <i className="fas fa-info-circle text-danger me-2" />
                  Online booking is launching soon. Until then, to confirm a booking please call us on{" "}
                  <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a> or email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                {/* Step 1: services */}
                <h3 className="fs-5 mb-3"><span className="text-danger me-2">1.</span>Choose a service</h3>
                <div className="row g-3 mb-5">
                  {SERVICES.map((service) => (
                    <div key={service.id} className="col-md-6">
                      <input
                        type="checkbox"
                        className="btn-check"
                        id={`service-${service.id}`}
                        name="services"
                        value={service.id}
                        checked={selected.includes(service.id)}
                        onChange={() => toggleService(service.id)}
                        autoComplete="off"
                      />
                      <label className="btn btn-outline-danger text-start w-100 h-100 p-4 rounded-4" htmlFor={`service-${service.id}`}>
                        <span className="d-flex align-items-center mb-2">
                          <i className={`fas ${service.icon} fs-4 me-3`} />
                          <span className="fs-5 fw-bold">{service.title}</span>
                          {selected.includes(service.id) && <i className="fas fa-check-circle ms-auto" />}
                        </span>
                        <span className="small" style={{display: "block"}}>{service.text}</span>
                      </label>
                    </div>
                  ))}
                </div>

                {/* Step 2: contact details */}
                <h3 className="fs-5 mb-3"><span className="text-danger me-2">2.</span>Your details</h3>
                <div className="row g-3 mb-5">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="booking-name" name="name" placeholder="Full Name" autoComplete="name" />
                      <label htmlFor="booking-name">Full Name</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="booking-organisation" name="organisation" placeholder="Organisation (optional)" autoComplete="organization" />
                      <label htmlFor="booking-organisation">Organisation (optional)</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="tel" className="form-control" id="booking-phone" name="phone" placeholder="Phone Number" autoComplete="tel" />
                      <label htmlFor="booking-phone">Phone Number</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="email" className="form-control" id="booking-email" name="email" placeholder="Email Address" autoComplete="email" />
                      <label htmlFor="booking-email">Email Address</label>
                    </div>
                  </div>
                </div>

                {/* Step 3: event details */}
                <h3 className="fs-5 mb-3"><span className="text-danger me-2">3.</span>Event or session details</h3>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="booking-event-type" name="eventType" placeholder="Event or Session Type" />
                      <label htmlFor="booking-event-type">Event or Session Type</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="booking-venue" name="venue" placeholder="Venue / Location" />
                      <label htmlFor="booking-venue">Venue / Location</label>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-floating">
                      <input type="date" className="form-control" id="booking-date" name="date" placeholder="Date" />
                      <label htmlFor="booking-date">Date</label>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-floating">
                      <input type="time" className="form-control" id="booking-time" name="startTime" placeholder="Start Time" />
                      <label htmlFor="booking-time">Start Time</label>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-floating">
                      <input type="number" min="1" className="form-control" id="booking-guests" name="guests" placeholder="Expected Guests or Participants" />
                      <label htmlFor="booking-guests">Guests / Participants</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea className="form-control" id="booking-notes" name="notes" placeholder="Anything else we should know?" style={{height: 120}} />
                      <label htmlFor="booking-notes">Anything else we should know?</label>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-danger py-2 px-4 rounded-pill">
                  <i className="fas fa-calendar-check me-2" />Book
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4 wow fadeIn" data-wow-delay="0.3s">
              <div className="bg-white shadow-sm rounded-4 p-4 mb-4">
                <h2 className="fs-4 mb-4">How Booking Works</h2>
                <ul className="list-unstyled mb-0">
                  {STEPS.map((step, i) => (
                    <li key={step.title} className={`d-flex ${i < STEPS.length - 1 ? "mb-4" : ""}`}>
                      <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle me-3" style={{flexShrink: 0}}>
                        <i className={`fas ${step.icon}`} />
                      </div>
                      <div>
                        <h3 className="mb-1" style={{fontSize: "1rem"}}>{step.title}</h3>
                        <p className="small mb-0">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-brand-gradient-green text-white rounded-4 p-4">
                <h2 className="fs-4 text-white mb-3">Need Help Now?</h2>
                <p className="text-white-50 mb-3">Talk to our team directly about availability and pricing.</p>
                <p className="mb-2"><i className="fa fa-phone-alt text-danger me-3" /><a className="text-white" href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a></p>
                <p className="mb-4"><i className="fa fa-envelope text-danger me-3" /><a className="text-white" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
                <Link className="btn btn-outline-light py-2 px-4 rounded-pill" to="/contact">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Booking End */}
    </div>
  );
}

export default Booking;
