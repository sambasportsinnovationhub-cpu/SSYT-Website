import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { WAYS } from "../data/involvement";

const STEPS = [
  { icon: "fa-hand-pointer", title: "Choose how to help", text: "Pick the way of getting involved that suits you best." },
  { icon: "fa-edit", title: "Tell us about yourself", text: "Answer a few short questions. Your request opens in your email app, ready to send." },
  { icon: "fa-envelope-open-text", title: "We review and reply", text: "Our team reviews every request and follows up with you by email." },
];

function GetInvolved() {
  return (
    <div>
      <Seo
        title="Get Involved"
        description="Volunteer, mentor, partner, sponsor an event, join a program, apply for an internship or donate equipment with SambaSports Youth Trust in Kwale County, Kenya."
        path="/get-involved"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-0 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Get Involved</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Get Involved</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">How It Works</h2>
          <ol className="involve-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="involve-step">
                <span className="involve-step-num" aria-hidden="true">{i + 1}</span>
                <i className={`fas ${s.icon} involve-step-icon`} aria-hidden="true" />
                <h3 className="involve-step-title">{s.title}</h3>
                <p className="mb-0">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 680 }}>
            <h2 className="display-6 mb-3">There's a Place for You</h2>
            <p className="mb-0">
              Whether you have an afternoon, a skill, an idea or an organisation behind you, you can help us
              colour the world of young people. Choose how you'd like to get involved.
            </p>
          </div>

          <div className="row g-4">
            {WAYS.map((w) => (
              <div className="col-md-6 col-lg-4" key={w.slug}>
                <Link to={`/get-involved/${w.slug}`} className="involve-card">
                  <span className="involve-card-icon" aria-hidden="true"><i className={`fas ${w.icon}`} /></span>
                  <h3 className="involve-card-title">{w.title}</h3>
                  <p className="involve-card-text">{w.summary}</p>
                  <span className="involve-card-cta">
                    Get started <i className="fas fa-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            ))}
            <div className="col-md-6 col-lg-4">
              <Link to="/donate" className="involve-card involve-card-alt">
                <span className="involve-card-icon" aria-hidden="true"><i className="fas fa-hand-holding-heart" /></span>
                <h3 className="involve-card-title">Give Financially</h3>
                <p className="involve-card-text">Support our work with a gift by bank transfer.</p>
                <span className="involve-card-cta">
                  See donation details <i className="fas fa-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GetInvolved;
