import { Link } from "react-router-dom";
import Seo from "./Seo";

// The original template only had placeholder/empty markup for these pages
// (no real content was ever authored). This keeps them consistent with the
// rest of the site's look instead of leaving a blank page. noindex is set
// unconditionally since every page using this component renders the same
// thin "coming soon" body text - indexing several near-duplicate pages would
// hurt search results, not help them.
//
// `message`, `description` and `path` are optional overrides for the rare
// placeholder that isn't a "content page about our X work" - e.g. the
// /booking/coming-soon screen the Book button lands on. Pages that don't
// pass them keep the original default copy.
function ComingSoon({ title, parentLabel, message, description, path }) {
  return (
    <div>
      <Seo
        title={title}
        description={description || `${title} at SambaSports Youth Trust - more detail on this page is coming soon. Get in touch to learn more about our ${title} work in Kwale County, Kenya.`}
        path={path}
        noindex
      />
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">{title}</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              {parentLabel && <li className="breadcrumb-item"><span className="text-white">{parentLabel}</span></li>}
              <li className="breadcrumb-item text-danger active" aria-current="page">{title}</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
        <div className="container text-center">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <i className="fas fa-hourglass-half display-1 text-danger"></i>
              <h2 className="mb-4">Content Coming Soon</h2>
              <p className="mb-4">{message || `We're still putting this page together. Check back soon, or get in touch if you'd like to know more about our ${title} work.`}</p>
              <Link className="btn btn-outline-danger py-2 px-3" to="/contact">
                Contact Us
                <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                  <i className="fa fa-arrow-right"></i>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComingSoon;
