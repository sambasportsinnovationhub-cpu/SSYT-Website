import { Link } from "react-router-dom";
import Seo from "../../components/Seo";
import ProjectSection from "../../components/ProjectSection";
import { SHARED_FUTURES as P } from "../../data/sharedFutures";

// All the copy is in src/data/sharedFutures.js (the organisation's write-up,
// word for word). The layout is the shared ProjectSection, the same one the
// Gender & Special Programs projects use.

function SharedFutures() {
  return (
    <div>
      <Seo
        title="Shared Futures Project"
        description="Shared Futures, by SambaSports Youth Trust with support from Kerk in Actie through Cordaid: mental wellness, interfaith cohesion and economic empowerment for young people in Kwale, Mombasa and Tana River counties."
        path="/projects/shared-futures"
        image="/img/programs/shared-futures/hero.jpg"
        imageWidth={P.hero.w}
        imageHeight={P.hero.h}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Programs", path: "/programs" },
          { name: "Shared Futures", path: "/projects/shared-futures" },
        ]}
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Shared Futures</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/programs">Programs</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Shared Futures</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <ProjectSection project={P} />

      {/* CTA */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="rounded-4 p-5 bg-brand-gradient-green">
                <h2 className="mb-3 text-white">Build a Shared Future With Us</h2>
                <p className="mb-4 text-white-50">Partner with us, volunteer or mentor, and help young people grow in wellbeing, peace and livelihoods.</p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link className="btn btn-danger rounded-pill px-4 py-2" to="/get-involved">
                    <i className="fas fa-hands-helping me-2" aria-hidden="true" /> Get Involved
                  </Link>
                  <Link className="btn btn-outline-light rounded-pill px-4 py-2" to="/get-involved/partner">
                    <i className="fas fa-handshake me-2" aria-hidden="true" /> Partner With Us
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

export default SharedFutures;
