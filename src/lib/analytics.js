const GA_MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID;

// GA4 is configured with send_page_view: false (see Analytics.jsx) — this is
// the single source of truth for page views, called by Layout.jsx on every
// route change (including the first), rather than relying on GA4's own
// auto-pageview, which only fires once on initial script load and doesn't
// see client-side route changes in this SPA.
export function pageview(path) {
  if (!GA_MEASUREMENT_ID || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_title: document.title,
    page_location: window.location.href,
  });
}

export function trackEvent(action, category, label) {
  if (!GA_MEASUREMENT_ID || typeof window.gtag !== "function") return;
  window.gtag("event", action, { event_category: category, event_label: label });
}
