import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Seo from "../../components/Seo";
import ProjectSection from "../../components/ProjectSection";
import { GENDER_PROJECTS } from "../../data/genderPrograms";

// Each project in src/data/genderPrograms.js gets one <section>. Every block
// below is optional and only renders when the project has that content, so a
// project never shows an empty or made-up section.

function GenderSpecialPrograms() {
  const { hash } = useLocation();

  // Arriving with #emprotect or #sport-coach-plus (e.g. from another page):
  // Layout scrolls to the top on route change, so jump after it has.
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "instant", block: "start" });
    }, 150);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <div>
      <Seo
        title="Gender & Special Programs"
        description="SambaSports Youth Trust's Gender & Special Programs: EmProtect+, child protection in Mombasa County with Terre des Hommes Netherlands, and Sport Coach+, mental health and wellbeing through sport in Kakuma and Nairobi."
        path="/departments/gender-special-programs"
        image="/img/programs/emprotect/hero.jpg"
        imageWidth={1600}
        imageHeight={794}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Programs", path: "/programs" },
          { name: "Gender & Special Programs", path: "/departments/gender-special-programs" },
        ]}
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Gender &amp; Special Programs</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/programs">Programs</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Gender &amp; Special Programs</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Intro + project jump links */}
      <div className="container-xxl pb-5">
        <div className="container">
          <div className="text-center mx-auto" style={{ maxWidth: 760 }}>
            <h2 className="display-6 mb-3">Our Projects</h2>
            <p className="mb-4">Programs championing gender equity and diversity within our youth community.</p>
            <nav aria-label="Projects in Gender & Special Programs">
              <ul className="proj-jump">
                {GENDER_PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <a href={`#${p.slug}`}>
                      <span className="proj-jump-icon" aria-hidden="true"><i className={`fa ${p.focusIcon}`} /></span>
                      <span className="proj-jump-text"><strong>{p.name}</strong><small>{p.focus}</small></span>
                      <i className="fa fa-arrow-down proj-jump-go" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {GENDER_PROJECTS.map((p) => (
        <ProjectSection key={p.slug} project={p} />
      ))}

      {/* CTA */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="rounded-4 p-5 bg-brand-gradient-green">
                <h2 className="mb-3 text-white">Stand With Every Young Person</h2>
                <p className="mb-4 text-white-50">Partner with us, volunteer or mentor, and help build safe, supportive communities for children and young people.</p>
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

export default GenderSpecialPrograms;
