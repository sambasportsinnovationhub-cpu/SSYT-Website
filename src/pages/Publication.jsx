import { useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Seo from "../components/Seo";
import NotFound from "./NotFound";
import { PUBLICATIONS, findPublication, pageSrc, pageAlt, publicationPath, coverSrc, coverSrcSet } from "../data/publications";

// Scroll so a document page sits just below the fixed navbar.
function scrollToPage(n, behavior = "smooth") {
  const el = document.getElementById(`doc-page-${n}`);
  if (!el) return;
  const navbar = document.querySelector(".fixed-top");
  const offset = (navbar ? navbar.offsetHeight : 0) + 16;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior });
}

// Read-only, on-site reader for a newsletter, magazine or concept note. Like
// the Strategic Plan reader, the document is shown as page images, not a PDF,
// so it reads the same on every device and has no download button.
// ?page=N opens it at page N.
function Publication() {
  const { slug } = useParams();
  const doc = findPublication(slug);
  const [searchParams] = useSearchParams();
  const startPage = parseInt(searchParams.get("page"), 10);

  useEffect(() => {
    if (!doc || !(startPage >= 2 && startPage <= doc.pages)) return undefined;
    // Run after Layout's scroll-to-top on route change, and jump instantly.
    const timer = setTimeout(() => scrollToPage(startPage, "instant"), 150);
    return () => clearTimeout(timer);
  }, [doc, startPage]);

  if (!doc) return <NotFound />;

  const pages = Array.from({ length: doc.pages }, (_, i) => i + 1);
  const others = PUBLICATIONS.filter((p) => p.slug !== doc.slug);

  return (
    <div>
      <Seo
        title={doc.title}
        description={doc.summary}
        path={publicationPath(doc)}
        image={pageSrc(doc, 1)}
        imageWidth={doc.pageWidth}
        imageHeight={doc.pageHeight}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: doc.title, path: publicationPath(doc) },
        ]}
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <span className="pub-eyebrow pub-eyebrow-light mb-3">{doc.kind}</span>
          <h1 className="display-6 text-white animated slideInDown mb-4 mx-auto" style={{ maxWidth: 900 }}>{doc.title}</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/blog#publications">Blog</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">{doc.kind}</li>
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
              <nav className="plan-toc rounded-4 bg-light p-3" aria-label={`${doc.title}: contents`}>
                <h2 className="h5 mb-1">Contents</h2>
                <p className="small text-muted mb-3">{doc.pages} pages. Select a section to jump to it.</p>
                <ul className="plan-toc-list list-unstyled mb-3">
                  {doc.contents.map((c) => (
                    <li key={c.title}>
                      <button type="button" className="plan-toc-link w-100 rounded-pill" onClick={() => scrollToPage(c.page)}>
                        <span>{c.title}</span>
                        <span className="plan-toc-page">p. {c.page}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <Link className="small fw-bold text-danger" to="/blog#publications">
                  <i className="fas fa-arrow-left me-2" aria-hidden="true" />All publications
                </Link>
              </nav>
            </div>

            {/* Document pages */}
            <div className="col-lg-8 plan-reader-col">
              <p className="mb-4">{doc.summary}</p>
              <div className="plan-reader" onContextMenu={(e) => e.preventDefault()}>
                {pages.map((n) => (
                  <figure key={n} id={`doc-page-${n}`} className="plan-page bg-white rounded-4 shadow-sm overflow-hidden mb-4">
                    <img
                      src={pageSrc(doc, n)}
                      alt={pageAlt(doc, n)}
                      width={doc.pageWidth}
                      height={doc.pageHeight}
                      loading={n <= 2 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                    />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More publications */}
      <div className="container-xxl pb-5">
        <div className="container">
          <h2 className="h3 text-center mb-4">More Publications</h2>
          <div className="row g-4 justify-content-center">
            {others.map((p) => (
              <div className="col-sm-6 col-lg-4" key={p.slug}>
                <Link to={publicationPath(p)} className="pub-mini h-100">
                  <span className="pub-mini-cover">
                    <img src={coverSrc(p, true)} srcSet={coverSrcSet(p)} sizes="96px" width={p.cover.sm} height={p.cover.smh} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span>
                    <span className="pub-mini-kind">{p.kind}</span>
                    <span className="pub-mini-title">{p.title}</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Publication;
