import { useRef } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import FacebookCta from "../components/FacebookCta";

const CONTACT_EMAIL = "info@sambasportsyouth.org";

function Contact() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);

  // No backend is wired up here, so the form composes a mailto: link from
  // the entered fields and hands off to the visitor's own email client -
  // genuinely functional without needing server infrastructure.
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const subject = subjectRef.current.value.trim() || "Website enquiry";
    const message = messageRef.current.value.trim();

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <div>
      <Seo
        title="Contact Us"
        description="Get in touch with SambaSports Youth Trust in Kombani, Kwale County, Kenya. Reach out about our programs, partnerships, or ways to get involved."
        path="/contact"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Contact Us</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Contact Us</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Contact Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
              <div className="d-inline-block rounded-pill bg-secondary text-danger py-1 px-3 mb-3">Contact Us</div>
              <h2 className="display-6 mb-5">If You Have Any Query, Please Contact Us</h2>
              <p className="mb-4">Fill out the form below and it will open in your email app, ready to send to our team - or reach us directly at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input ref={nameRef} type="text" className="form-control" id="name" placeholder="Your Name" required />
                      <label htmlFor="name">Your Name</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input ref={emailRef} type="email" className="form-control" id="email" placeholder="Your Email" required />
                      <label htmlFor="email">Your Email</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <input ref={subjectRef} type="text" className="form-control" id="subject" placeholder="Subject" />
                      <label htmlFor="subject">Subject</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea ref={messageRef} className="form-control" placeholder="Leave a message here" id="message" style={{height: 100}} required />
                      <label htmlFor="message">Message</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-outline-danger py-2 px-3 me-3">
                      Send Message
                      <div className="d-inline-flex btn-sm-square bg-white text-danger rounded-circle ms-2">
                        <i className="fa fa-arrow-right" />
                      </div>
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s" style={{minHeight: 450}}>
              <div className="position-relative rounded overflow-hidden h-100">
                <iframe title="SambaSports Youth Trust HQ Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5627.38555978245!2d39.591182035276034!3d-4.188431630574263!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1840415b4b9f5307%3A0x5210131dbefc8ccb!2sSamba%20Sports%20Youth%20Agenda%20HQs!5e0!3m2!1sen!2ske!4v1775564746093!5m2!1sen!2ske" width="100%" height={450} style={{border: 0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade">
                </iframe>
              </div>
            </div>
          </div>
          <div className="row mt-5">
            <div className="col-12 wow fadeIn" data-wow-delay="0.1s">
              <FacebookCta text="Message us on Facebook, or follow our page for news, photos and event updates." />
            </div>
          </div>
        </div>
      </div>
      {/* Contact End */}
    </div>
  );
}

export default Contact;
