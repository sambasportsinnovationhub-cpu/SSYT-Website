import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  PLAN_GOAL,
  PLAN_OBJECTIVES,
  PLAN_APPROACHES,
  PLAN_CONTENTS,
  PLAN_PAGE_COUNT,
  PLAN_PAGE_WIDTH,
  PLAN_PAGE_HEIGHT,
  planPageSrc,
} from "../data/strategicPlan";

const ALL_SDGS = [...new Set(PLAN_OBJECTIVES.flatMap((o) => o.sdgs))];

// About page section summarizing the Strategic Plan 2024-2028, with an
// interactive explorer for the five objectives and a link to /strategic-plan,
// where the whole document can be read page by page.
function StrategicPlanSection() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const objective = PLAN_OBJECTIVES[active];

  // Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern).
  const onTabKeyDown = (e) => {
    const last = PLAN_OBJECTIVES.length - 1;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="container-xxl py-5" id="strategic-plan">
      <div className="container">
        <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
          <span className="plan-eyebrow d-inline-block rounded-pill bg-danger text-white px-3 py-1 mb-3">Strategic Plan 2024 – 2028</span>
          <h2 className="text-brand-green display-6 mb-4">Our Strategic Focus</h2>
          <p className="mx-auto mb-0" style={{ maxWidth: 640 }}>
            Our five-year roadmap for colouring the world of young people: one goal, five strategic objectives, and the approaches we will use to reach them.
          </p>
        </div>

        {/* Strategic goal */}
        <div className="rounded-4 shadow bg-brand-gradient-green text-white p-4 p-lg-5 mb-5 wow fadeInUp" data-wow-delay="0.1s">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <p className="plan-eyebrow text-white-50 mb-2">
                <i className="fas fa-bullseye me-2" />Our 2024 – 2028 Strategic Goal
              </p>
              <p className="plan-goal text-white mb-0">“{PLAN_GOAL}”</p>
            </div>
            <div className="col-lg-4">
              <div className="plan-stats text-center">
                <div className="plan-stat rounded-4 p-2">
                  <div className="plan-stat-num">{PLAN_OBJECTIVES.length}</div>
                  <div className="small">Strategic objectives</div>
                </div>
                <div className="plan-stat rounded-4 p-2">
                  <div className="plan-stat-num">5</div>
                  <div className="small">Years, 2024 – 2028</div>
                </div>
                <div className="plan-stat rounded-4 p-2">
                  <div className="plan-stat-num">{ALL_SDGS.length}</div>
                  <div className="small">UN SDGs aligned</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Strategic objectives explorer */}
        <div className="text-center mb-4 wow fadeInUp" data-wow-delay="0.1s">
          <h3 className="text-brand-green mb-2">Our Five Strategic Objectives</h3>
          <p className="text-muted mb-0">Select an objective to see what we will achieve and how.</p>
        </div>
        <div className="row g-4 mb-5 wow fadeInUp" data-wow-delay="0.1s">
          <div className="col-lg-4">
            <div className="plan-tabs" role="tablist" aria-label="Strategic objectives" aria-orientation="vertical">
              {PLAN_OBJECTIVES.map((o, i) => (
                <button
                  key={o.short}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`plan-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="plan-panel"
                  tabIndex={active === i ? 0 : -1}
                  className={`plan-tab d-flex align-items-center w-100 rounded-4 p-3${active === i ? " active" : ""}`}
                  onClick={() => setActive(i)}
                  onKeyDown={onTabKeyDown}
                >
                  <span className="plan-tab-num d-flex align-items-center justify-content-center rounded-circle me-3">{i + 1}</span>
                  <span className="plan-tab-label">{o.short}</span>
                  <i className={`fas ${o.icon} plan-tab-icon ms-2`} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
          <div className="col-lg-8">
            <div
              className="plan-panel card h-100 border-0 rounded-4 shadow-sm"
              role="tabpanel"
              id="plan-panel"
              aria-labelledby={`plan-tab-${active}`}
              tabIndex={0}
            >
              <div className="card-body p-4 p-lg-5" key={active}>
                <div className="d-flex align-items-center flex-wrap gap-2 mb-3">
                  <span className="plan-eyebrow text-danger me-2">Objective {active + 1} of {PLAN_OBJECTIVES.length}</span>
                  {objective.sdgs.map((n) => (
                    <span key={n} className="plan-sdg rounded-pill">SDG {n}</span>
                  ))}
                </div>
                <h4 className="text-brand-green d-flex align-items-center mb-3">
                  <i className={`fas ${objective.icon} text-danger me-3`} aria-hidden="true" />
                  {objective.short}
                </h4>
                <p className="plan-statement border-start-4 border-danger mb-3">{objective.statement}</p>
                <p className="lh-lg mb-4">{objective.summary}</p>
                <div className="row g-4">
                  <div className="col-md-6">
                    <h5 className="plan-list-title mb-3">
                      <i className="fas fa-flag-checkered text-danger me-2" aria-hidden="true" />What we will achieve
                    </h5>
                    <ul className="plan-list list-unstyled mb-0">
                      {objective.outcomes.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h5 className="plan-list-title mb-3">
                      <i className="fas fa-tasks text-danger me-2" aria-hidden="true" />How we will get there
                    </h5>
                    <ul className="plan-list list-unstyled mb-0">
                      {objective.actions.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                </div>
                <Link className="plan-more d-inline-flex align-items-center fw-bold text-danger mt-4" to={`/strategic-plan?page=${objective.page}`}>
                  Read Objective {active + 1} in the full plan (page {objective.page})
                  <i className="fas fa-arrow-right ms-2" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Program model */}
        <div className="text-center mb-4 wow fadeInUp" data-wow-delay="0.1s">
          <h3 className="text-brand-green mb-2">How We Will Deliver It</h3>
          <p className="text-muted mx-auto mb-0" style={{ maxWidth: 640 }}>
            Our program model is youth-centred and peer-led, built around sports, arts and dialogue.
          </p>
        </div>
        <div className="row g-4 mb-5">
          {PLAN_APPROACHES.map((a) => (
            <div className="col-md-6 col-lg-4 wow fadeInUp" data-wow-delay="0.1s" key={a.name}>
              <div className="card h-100 border-0 border-start-4 border-danger rounded-4 bg-light hover-lift">
                <div className="card-body p-4">
                  <i className={`fas ${a.icon} fa-2x text-danger mb-3`} aria-hidden="true" />
                  <h4 className="h5 mb-2">{a.name}</h4>
                  <p className="mb-0">{a.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Read the full plan */}
        <div className="rounded-4 shadow-sm bg-brand-gradient-cream border border-warning p-4 p-lg-5 wow fadeInUp" data-wow-delay="0.1s">
          <div className="row g-4 align-items-center">
            <div className="col-lg-4 text-center">
              <Link to="/strategic-plan" className="plan-cover d-inline-block rounded-4 overflow-hidden shadow" aria-label="Read the full Strategic Plan 2024-2028 online">
                <img
                  loading="lazy"
                  src={planPageSrc(1)}
                  alt="Cover of the SambaSports Strategic Plan 2024-2028"
                  width={PLAN_PAGE_WIDTH}
                  height={PLAN_PAGE_HEIGHT}
                  className="img-fluid"
                />
              </Link>
            </div>
            <div className="col-lg-8">
              <h3 className="text-brand-green mb-3">Read the Full Strategic Plan</h3>
              <p className="mb-3">
                The full {PLAN_PAGE_COUNT}-page plan covers our theory of change, our SWOT analysis, each objective in detail, the track record we are building on, and how we will monitor and evaluate progress. You can read all of it here on our website.
              </p>
              <ul className="plan-contents list-unstyled d-flex flex-wrap gap-2 mb-4">
                {PLAN_CONTENTS.filter((c) => c.page > 2).map((c) => (
                  <li key={c.title} className="rounded-pill bg-white px-3 py-1 small">{c.title}</li>
                ))}
              </ul>
              <Link className="btn btn-danger rounded-pill py-2 px-4" to="/strategic-plan">
                <i className="fas fa-book-open me-2" aria-hidden="true" />Read the Plan Online
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StrategicPlanSection;
