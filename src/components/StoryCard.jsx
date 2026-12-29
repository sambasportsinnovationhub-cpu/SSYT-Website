import { Link } from "react-router-dom";
import { STORIES, THEMES, storyMinutes } from "../data/stories";

// A "Stories of Change" card. The stories have no photos, so each card is
// typographic: its number, a theme ribbon and an icon medallion.
function StoryCard({ story, headingLevel = 3 }) {
  const theme = THEMES[story.theme];
  const n = String(STORIES.indexOf(story) + 1).padStart(2, "0");
  const H = `h${headingLevel}`;
  return (
    <article className={`story-card story-theme-${story.theme}`}>
      <div className="story-card-top">
        <span className="story-card-num" aria-hidden="true">{n}</span>
        <span className="story-card-medal" aria-hidden="true"><i className={`fas ${story.icon}`} /></span>
      </div>
      <span className="story-tag"><i className={`fas ${theme.icon}`} aria-hidden="true" />{theme.label}</span>
      <H className="story-card-title">
        <Link to={`/stories/${story.slug}`} className="stretched-link">{story.title}</Link>
      </H>
      <p className="story-card-text">{story.standfirst}</p>
      <div className="story-card-foot">
        <span><i className="far fa-clock me-1" aria-hidden="true" />{storyMinutes(story)} min read</span>
        <span className="story-card-go" aria-hidden="true">Read the story <i className="fas fa-arrow-right" /></span>
      </div>
    </article>
  );
}

export default StoryCard;
