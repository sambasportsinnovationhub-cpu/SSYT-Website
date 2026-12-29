import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import { ORG_REF, absoluteUrl } from "../lib/structuredData";
import NotFound from "./NotFound";
import { POSTS, formatPostDate, getPost, loadPostHtml } from "../data/blog";

function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = getPost(slug);
  const [html, setHtml] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!post) return undefined;
    let live = true;
    setHtml(null);
    setFailed(false);
    loadPostHtml(post.slug)
      .then((h) => { if (live) setHtml(h); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [post]);

  if (!post) return <NotFound />;

  const i = POSTS.indexOf(post);
  const newer = i > 0 ? POSTS[i - 1] : null;
  const older = i < POSTS.length - 1 ? POSTS[i + 1] : null;

  // Links between posts are plain <a href="/blog/..."> inside the imported
  // HTML; route them through React Router instead of a full page reload.
  const onContentClick = (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.startsWith("/") && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <div>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        image={post.cover ? post.cover.src : undefined}
        imageWidth={post.cover ? post.cover.w : undefined}
        imageHeight={post.cover ? post.cover.h : undefined}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        structuredData={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.modified || post.date,
          ...(post.cover ? { image: { "@type": "ImageObject", url: absoluteUrl(post.cover.src), width: post.cover.w, height: post.cover.h } } : {}),
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          inLanguage: "en",
          author: ORG_REF,
          publisher: ORG_REF,
        }}
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header blog-post-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="blog-post-title text-white animated slideInDown mb-3">{post.title}</h1>
          <p className="blog-post-meta animated slideInDown">
            <span><i className="far fa-calendar-alt me-2" aria-hidden="true" /><time dateTime={post.date}>{formatPostDate(post.date)}</time></span>
            <span><i className="far fa-clock me-2" aria-hidden="true" />{post.minutes} min read</span>
          </p>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/blog">Blog</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Story</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="container-xxl pb-5">
        <div className="container">
          <article className="blog-article">
              {post.cover && (
                <img
                  className="blog-post-cover"
                  src={post.cover.src}
                  width={post.cover.w}
                  height={post.cover.h}
                  alt={post.cover.alt}
                />
              )}

              {failed ? (
                <div className="text-center py-5">
                  <p className="mb-3">Sorry, this story couldn't be loaded. Please check your connection and try again.</p>
                  <button type="button" className="btn btn-outline-danger rounded-pill px-4" onClick={() => window.location.reload()}>Try again</button>
                </div>
              ) : html === null ? (
                <div className="blog-loading" role="status">
                  <div className="spinner-grow text-danger" aria-hidden="true" />
                  <span className="visually-hidden">Loading story…</span>
                </div>
              ) : (
                // Content is imported once from our own previous website and
                // sanitized at import time (allow-listed tags, no scripts,
                // styles or event attributes) - see "Blog" in CLAUDE.md.
                // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
                <div className="blog-content" onClick={onContentClick} dangerouslySetInnerHTML={{ __html: html }} />
              )}

              <div className="blog-post-footer">
                <Link to="/blog" className="blog-back">
                  <i className="fas fa-arrow-left me-2" aria-hidden="true" />All stories
                </Link>
              </div>

              {(newer || older) && (
                <nav className="blog-post-nav" aria-label="More stories">
                  {older ? (
                    <Link to={`/blog/${older.slug}`} className="blog-post-nav-link">
                      <span className="blog-post-nav-label"><i className="fas fa-arrow-left me-2" aria-hidden="true" />Older story</span>
                      <span className="blog-post-nav-title">{older.title}</span>
                    </Link>
                  ) : <span />}
                  {newer ? (
                    <Link to={`/blog/${newer.slug}`} className="blog-post-nav-link text-end">
                      <span className="blog-post-nav-label">Newer story<i className="fas fa-arrow-right ms-2" aria-hidden="true" /></span>
                      <span className="blog-post-nav-title">{newer.title}</span>
                    </Link>
                  ) : <span />}
                </nav>
              )}
          </article>
        </div>
      </div>
    </div>
  );
}

export default BlogPost;
