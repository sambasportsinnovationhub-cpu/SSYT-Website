import { Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import { ORG_REF, absoluteUrl } from "../lib/structuredData";
import StoryCard from "../components/StoryCard";
import NotFound from "./NotFound";
import { STORIES, THEMES, getStory, storyMinutes } from "../data/stories";

function Story() {
  const { slug } = useParams();
  const story = getStory(slug);
  if (!story) return <NotFound />;

  const theme = THEMES[story.theme];
  const i = STORIES.indexOf(story);
  const prev = i > 0 ? STORIES[i - 1] : null;
  const next = i < STORIES.length - 1 ? STORIES[i + 1] : null;
  // Three more stories, starting after this one and wrapping round.
  const more = [1, 2, 3].map((k) => STORIES[(i + k) % STORIES.length]);
  const description = story.standfirst.length > 158
    ? `${story.standfirst.slice(0, 155).replace(/\s+\S*$/, "")}…`
    : story.standfirst;

  return (
    <div>
      <Seo
        title={story.title}
        description={description}
        path={`/stories/${story.slug}`}
        type="article"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: story.title, path: `/stories/${story.slug}` },
        ]}
        structuredData={{
          "@type": "Article",
          headline: story.title,
          description,
          mainEntityOfPage: absoluteUrl(`/stories/${story.slug}`),
          inLanguage: "en",
          author: ORG_REF,
          publisher: ORG_REF,
        }}
      />

      <header className={`story-hero story-theme-${story.theme}`}>
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-4">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/blog">Blog</Link></li>
              <li className="breadcrumb-item"><Link to="/blog#stories-of-change">Stories of Change</Link></li>
            </ol>
          </nav>
          <span className="story-tag story-tag-light"><i className={`fas ${theme.icon}`} aria-hidden="true" />{theme.label}</span>
          <h1 className="story-title">{story.title}</h1>
          <p className="story-standfirst">{story.standfirst}</p>
          <p className="story-hero-meta">
            <span><i className="fas fa-map-marker-alt" aria-hidden="true" />{story.place}</span>
            <span><i className="far fa-clock" aria-hidden="true" />{storyMinutes(story)} min read</span>
            <span><i className="fas fa-book-open" aria-hidden="true" />Story {i + 1} of {STORIES.length}</span>
          </p>
        </div>
        <span className="story-hero-icon" aria-hidden="true"><i className={`fas ${story.icon}`} /></span>
      </header>

      <div className="container py-5">
        <div className="row g-5">
          <article className={`col-lg-8 story-body story-theme-${story.theme}`}>
            {story.sections.map((section, si) => (
              <Fragment key={section.heading}>
                <section className="story-section">
                  <h2 className="story-h2">
                    <span className="story-h2-num" aria-hidden="true">{String(si + 1).padStart(2, "0")}</span>
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, pi) => (
                    <p key={pi} className={si === 0 && pi === 0 ? "story-lead" : undefined}>{p}</p>
                  ))}
                </section>
                {si === story.quoteAfter && (
                  <blockquote className="story-quote">
                    <i className="fas fa-quote-left" aria-hidden="true" />
                    <p>{story.quote}</p>
                  </blockquote>
                )}
              </Fragment>
            ))}

            <nav className="story-pager" aria-label="More stories">
              {prev ? (
                <Link to={`/stories/${prev.slug}`} className="story-pager-link">
                  <small><i className="fas fa-arrow-left me-1" aria-hidden="true" />Previous story</small>
                  <span>{prev.title}</span>
                </Link>
              ) : <span />}
              {next ? (
                <Link to={`/stories/${next.slug}`} className="story-pager-link story-pager-next">
                  <small>Next story<i className="fas fa-arrow-right ms-1" aria-hidden="true" /></small>
                  <span>{next.title}</span>
                </Link>
              ) : <span />}
            </nav>
          </article>

          <aside className="col-lg-4">
            <div className="story-aside">
              {story.facts.length > 0 && (
                <div className={`story-facts story-theme-${story.theme}`}>
                  <h2 className="story-aside-title">At a Glance</h2>
                  <ul>
                    {story.facts.map((f) => (
                      <li key={f.label}>
                        <strong>{f.value}</strong>
                        <span>{f.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="story-info">
                <h2 className="story-aside-title">Where</h2>
                <p><i className="fas fa-map-marker-alt" aria-hidden="true" />{story.place}</p>
                {story.partners.length > 0 && (
                  <>
                    <h2 className="story-aside-title">With Thanks To</h2>
                    <ul className="story-partners">
                      {story.partners.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </>
                )}
              </div>
              <div className="story-help">
                <h2 className="story-aside-title text-white">Be Part of the Next Story</h2>
                <p>Volunteer, mentor, partner or sponsor, and help us write more stories like this one.</p>
                <Link to="/get-involved" className="story-help-btn">Get Involved <i className="fas fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="story-more">
        <div className="container py-5">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
            <h2 className="display-6 mb-0">More Stories of Change</h2>
            <Link to="/blog#stories-of-change" className="blog-read-more">See all stories <i className="fas fa-arrow-right" aria-hidden="true" /></Link>
          </div>
          <div className="row g-4">
            {more.map((s) => (
              <div className="col-md-6 col-lg-4" key={s.slug}>
                <StoryCard story={s} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Story;
