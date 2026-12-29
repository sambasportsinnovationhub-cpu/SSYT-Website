import { FACEBOOK_URL } from "../data/social";

// "Follow us on Facebook" banner. A plain outbound link, not an embedded
// Facebook widget: an embed would load Facebook scripts and cookies on our
// pages, need CSP changes in vercel.json and a Terms update.
function FacebookCta({ title = "Follow SambaSports on Facebook", text = "News, photos and updates from our programs and events, as they happen.", className = "" }) {
  return (
    <div className={`fb-cta ${className}`}>
      <span className="fb-cta-icon" aria-hidden="true">
        <i className="fab fa-facebook-f" />
      </span>
      <div className="fb-cta-body">
        <h2 className="fb-cta-title">{title}</h2>
        <p className="fb-cta-text">{text}</p>
      </div>
      <a className="fb-cta-btn" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
        Visit our page
        <i className="fas fa-external-link-alt" aria-hidden="true" />
        <span className="visually-hidden"> (opens Facebook in a new tab)</span>
      </a>
    </div>
  );
}

export default FacebookCta;
