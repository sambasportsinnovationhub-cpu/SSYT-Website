import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Seo from "../components/Seo";
import {
  PLAN_CONTENTS,
  PLAN_PAGE_COUNT,
  PLAN_PAGE_WIDTH,
  PLAN_PAGE_HEIGHT,
  planPageSrc,
  planPageAlt,
} from "../data/strategicPlan";

const PAGES = Array.from({ length: PLAN_PAGE_COUNT }, (_, i) => i + 1);

// Scroll so a document page sits just below the fixed navbar.
function scrollToPage(n, behavior = "smooth") {
  const el = document.getElementById(`plan-page-${n}`);
  if (!el) return;
  const navbar = document.querySelector(".fixed-top");
  const offset = (navbar ? navbar.offsetHeight : 0) + 16;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior });
}

// Read-only, on-site reader for the Strategic Plan 2024-2028. The document is
// shown as page images (public/strategic-plan/), not a PDF, so it reads the
// same on every device and there is no download button. Supports
// ?page=N (from the About page objective links) to open at a given page.
function StrategicPlan() {
  const [searchParams] = useSearchParams();
  const startPage = parseInt(searchParams.get("page"), 10);

  useEffect(() => {
    if (!(startPage >= 2 && startPage <= PLAN_PAGE_COUNT)) return undefined;
    // Wait until after Layout's scroll-to-top on route change has run, then jump
    // instantly (the site sets smooth scrolling, which would still be animating).
    const timer = setTimeout(() => scrollToPage(startPage, "instant"), 150);
    return () => clearTimeout(timer);
  }, [startPage]);

  return (
    <div>
      <Seo
        title="Strategic Plan 2024-2028"
        description="Read SambaSports Youth Trust's full Strategic Plan 2024-2028 online: our goal, five strategic objectives, theory of change, SWOT analysis, program model and monitoring & evaluation plan."
        path="/strategic-plan"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
          { name: "Strategic Plan 2024-2028", path: "/strategic-plan" },
        ]}
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Strategic Plan 2024 – 2028</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/about">About Us</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Strategic Plan</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-4">
            {/* Contents */}
            <div className="col-lg-4">
              <nav className="plan-toc rounded-4 bg-light p-3" aria-label="Strategic plan contents">
                <h2 className="h5 text-brand-green mb-1">Contents</h2>
                <p className="small text-muted mb-3">{PLAN_PAGE_COUNT} pages. Select a section to jump to it.</p>
                <ul className="plan-toc-list list-unstyled mb-3">
                  {PLAN_CONTENTS.map((c) => (
                    <li key={c.title}>
                      <button type="button" className="plan-toc-link w-100 rounded-pill" onClick={() => scrollToPage(c.page)}>
                        <span>{c.title}</span>
                        <span className="plan-toc-page">p. {c.page}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <Link className="small fw-bold text-danger" to="/about">
                  <i className="fas fa-arrow-left me-2" aria-hidden="true" />Back to About Us
                </Link>
              </nav>
            </div>

            {/* Document pages */}
            <div className="col-lg-8 plan-reader-col">
              <div className="plan-reader" onContextMenu={(e) => e.preventDefault()}>
                {PAGES.map((n) => (
                  <figure key={n} id={`plan-page-${n}`} className="plan-page bg-white rounded-4 shadow-sm overflow-hidden mb-4">
                    <img
                      src={planPageSrc(n)}
                      alt={planPageAlt(n)}
                      width={PLAN_PAGE_WIDTH}
                      height={PLAN_PAGE_HEIGHT}
                      loading={n <= 2 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                    />
                  </figure>
                ))}
              </div>
              <div className="text-center">
                <Link className="btn btn-danger rounded-pill py-2 px-4" to="/about">
                  <i className="fas fa-arrow-left me-2" aria-hidden="true" />Back to About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StrategicPlan;
