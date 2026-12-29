import { useState } from "react";

// Click-to-play YouTube video. Shows the video's thumbnail and a play button;
// the real player (youtube-nocookie.com) loads only when the visitor presses
// play. That keeps pages fast (no YouTube scripts on load) and means YouTube
// gets no request from the visitor until they choose to watch.
// vercel.json's CSP allows frame-src youtube-nocookie.com for this.
function YouTubeEmbed({ id, title, className = "" }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`yt-embed ratio ratio-16x9 ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="yt-embed-btn" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            width={480}
            height={360}
          />
          <span className="yt-embed-play" aria-hidden="true">
            <i className="fas fa-play" />
          </span>
          <span className="yt-embed-title">{title}</span>
        </button>
      )}
    </div>
  );
}

export default YouTubeEmbed;
