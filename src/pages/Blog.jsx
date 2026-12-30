import { useEffect, useRef } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import Seo from "../components/Seo";
import StoryCard from "../components/StoryCard";
import { POSTS, formatPostDate } from "../data/blog";
import { STORIES } from "../data/stories";
import { PUBLICATIONS, publicationPath, coverSrc, coverSrcSet } from "../data/publications";

const PER_PAGE = 12;

function PostCover({ post, small = true, eager = false }) {
  if (!post.cover) {
    return (
      <div className="blog-card-cover blog-card-cover-empty" aria-hidden="true">
        <i className="fas fa-feather-alt" />
      </div>
    );
  }
  return (
    <div className="blog-card-cover">
      <img
        src={small ? post.cover.sm : post.cover.src}
        width={small ? post.cover.sw : post.cover.w}
        height={small ? post.cover.sh : post.cover.h}
        alt={post.cover.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}

function PostMeta({ post }) {
  return (
    <p className="blog-meta">
      <span><i className="far fa-calendar-alt me-1" aria-hidden="true" /><time dateTime={post.date}>{formatPostDate(post.date)}</time></span>
      <span><i className="far fa-clock me-1" aria-hidden="true" />{post.minutes} min read</span>
    </p>
  );
}

function Blog() {
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const listTop = useRef(null);

  const pages = Math.max(1, Math.ceil(POSTS.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, parseInt(params.get("page"), 10) || 1));
  const slice = POSTS.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  // On the first page, the newest post is shown large on its own.
  const featured = page === 1 ? slice[0] : null;
  const pagePosts = featured ? slice.slice(1) : slice;

  // Story and publication pages link back to /blog#stories-of-change and
  // /blog#publications. Layout scrolls to the top on every route change after
  // this effect runs, so wait a frame.
  useEffect(() => {
    if (hash !== "#stories-of-change" && hash !== "#publications") return undefined;
    const id = requestAnimationFrame(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => cancelAnimationFrame(id);
  }, [hash]);

  const update = (next) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    setParams(p);
  };

  // Paging scrolls back to the top of the list (not the top of the page).
  const prevPage = useRef(page);
  useEffect(() => {
    if (prevPage.current !== page && listTop.current) {
      listTop.current.scrollIntoView({ behavior: "instant", block: "start" });
    }
    prevPage.current = page;
  }, [page]);

  return (
    <div>
      <Seo
        title="Blog"
        description="News and stories from SambaSports Youth Trust: our programs, events, partnerships and the young people we work with in Kwale County and across Kenya's Coast."
        path="/blog"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Our Blog</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Blog</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="container-xxl py-5" ref={listTop} style={{ scrollMarginTop: 110 }}>
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 680 }}>
            <h2 className="display-6 mb-3">News From the Field</h2>
            <p className="mb-0">News, stories and updates from our programs, events and partnerships since 2018.</p>
          </div>

          {featured && (
            <article className="blog-featured mb-5">
              <Link to={`/blog/${featured.slug}`} className="blog-featured-media" tabIndex={-1} aria-hidden="true">
                <PostCover post={featured} small={false} eager />
              </Link>
              <div className="blog-featured-body">
                <span className="blog-badge">Latest story</span>
                <h2 className="blog-featured-title"><Link to={`/blog/${featured.slug}`}>{featured.title}</Link></h2>
                <PostMeta post={featured} />
                <p className="blog-excerpt">{featured.excerpt}</p>
                <Link to={`/blog/${featured.slug}`} className="blog-read-more">
                  Read More <i className="fas fa-arrow-right" aria-hidden="true" />
                  <span className="visually-hidden">: {featured.title}</span>
                </Link>
              </div>
            </article>
          )}

            <div className="row g-4">
              {pagePosts.map((post) => (
                <div className="col-md-6 col-lg-4" key={post.slug}>
                  <article className="blog-card h-100">
                    <Link to={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
                      <PostCover post={post} />
                    </Link>
                    <div className="blog-card-body">
                      <PostMeta post={post} />
                      <h3 className="blog-card-title"><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                      <p className="blog-excerpt">{post.excerpt}</p>
                      <Link to={`/blog/${post.slug}`} className="blog-read-more mt-auto">
                        Read More <i className="fas fa-arrow-right" aria-hidden="true" />
                        <span className="visually-hidden">: {post.title}</span>
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>

          {pages > 1 && (
            <nav className="blog-pagination" aria-label="Blog pages">
              <button type="button" disabled={page === 1} onClick={() => update({ page: String(page - 1) })} aria-label="Previous page">
                <i className="fas fa-chevron-left" aria-hidden="true" />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  type="button"
                  key={n}
                  className={n === page ? "active" : undefined}
                  aria-current={n === page ? "page" : undefined}
                  onClick={() => update({ page: n === 1 ? "" : String(n) })}
                >
                  {n}
                </button>
              ))}
              <button type="button" disabled={page === pages} onClick={() => update({ page: String(page + 1) })} aria-label="Next page">
                <i className="fas fa-chevron-right" aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </div>

      {page === 1 && (
        <section id="publications" className="pub-band" aria-labelledby="publications-heading">
          <div className="container">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: 680 }}>
              <span className="pub-eyebrow mb-3"><i className="fas fa-book-open" aria-hidden="true" />Newsletters &amp; Publications</span>
              <h2 id="publications-heading" className="display-6 mb-3">Read Our Latest Publications</h2>
              <p className="mb-0">Our newsletters, magazine and concept notes, page by page. Open any of them to read it right here on the site.</p>
            </div>
            <div className="row g-4">
              {PUBLICATIONS.map((p) => (
                <div className="col-sm-6 col-lg-3" key={p.slug}>
                  <article className="pub-card h-100">
                    <Link to={publicationPath(p)} className="pub-card-cover" tabIndex={-1} aria-hidden="true">
                      <img
                        src={coverSrc(p, true)}
                        srcSet={coverSrcSet(p)}
                        sizes="(min-width: 992px) 260px, (min-width: 576px) 45vw, 90vw"
                        width={p.cover.sm}
                        height={p.cover.smh}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="pub-card-body">
                      <p className="pub-card-meta"><span>{p.kind}</span><span>{p.pages} pages</span></p>
                      <h3 className="pub-card-title"><Link to={publicationPath(p)}>{p.title}</Link></h3>
                      <p className="pub-card-summary">{p.summary}</p>
                      <Link to={publicationPath(p)} className="blog-read-more mt-auto">
                        Read More <i className="fas fa-arrow-right" aria-hidden="true" />
                        <span className="visually-hidden">: {p.title}</span>
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {page === 1 && (
        <section id="stories-of-change" className="stories-band" aria-labelledby="stories-heading">
          <div className="container">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: 680 }}>
              <span className="stories-eyebrow"><i className="fas fa-seedling" aria-hidden="true" />Stories of Change</span>
              <h2 id="stories-heading" className="display-6 mb-3">Lives Touched, Communities Changed</h2>
              <p className="mb-0">Twelve stories, in our own words, of the young people, mentors and partners behind our work across Kwale, Mombasa and beyond.</p>
            </div>
            <div className="row g-4">
              {STORIES.map((story) => (
                <div className="col-md-6 col-lg-4" key={story.slug}>
                  <StoryCard story={story} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Blog;
