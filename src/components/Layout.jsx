import { Suspense, lazy, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Spinner from "./Spinner";
import BackToTop from "./BackToTop";
import RouteErrorBoundary from "./RouteErrorBoundary";
import Analytics from "./Analytics";
import { pageview } from "../lib/analytics";
import { markTransitionHandled, transitionPopupDue } from "../lib/transition";

// The temporary New Year message popup. Loaded on demand, and only when it is
// due (a visit that starts at "/", once per visit), so it adds nothing to the
// main bundle.
const TransitionMessage = lazy(() => import("./TransitionMessage"));
// One shared WOW instance for the app's lifetime. Bundling wowjs through
// webpack breaks its MutationObserver-based live-DOM-watching (it detects
// the observer via `this.MutationObserver`, which is `window` in a real
// <script> tag but resolves to nothing useful in a CommonJS module), so it
// only catches .wow elements present at the moment .init() first runs.
// wowjs's own fallback for exactly this case is .sync() - a manual rescan -
// which RouteWowSync below calls after every route's (possibly lazy-loaded)
// content has actually mounted.
let wowInstance = null;

function RouteWowSync({ pathname, children }) {
  useEffect(() => {
    if (!window.WOW) return;
    if (!wowInstance) {
      wowInstance = new window.WOW();
      wowInstance.init();
    } else {
      wowInstance.sync();
    }
    // Runs once per route change, but React defers this effect until this
    // component's subtree (including the possibly-suspended lazy route
    // content below it) has actually committed to the DOM.
  }, [pathname]);

  return children;
}

function Layout() {
  const location = useLocation();
  // Re-render once the New Year message is closed or read.
  const [, setMessageHandled] = useState(false);

  // Scroll to top on route change (SPA equivalent of loading a new page).
  // "instant" matters: Bootstrap sets html { scroll-behavior: smooth }, which
  // would otherwise animate this scroll and fight pages that scroll themselves
  // on load (the Strategic Plan reader's ?page=N, Blog's #stories-of-change).
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  // GA4 page view per route change. Deferred a tick so react-helmet-async has
  // already flushed the new route's <Seo> title into document.title.
  useEffect(() => {
    const timer = setTimeout(() => {
      pageview(location.pathname + location.search);
    }, 0);
    return () => clearTimeout(timer);
  }, [location.pathname, location.search]);

  // Global template behavior: spinner hide, WOW animations, back-to-top visibility.
  // The navbar itself is a solid, always-visible bar styled entirely in CSS now
  // (see .navbar in style.css) - it no longer needs a scroll-driven class/position
  // toggle, so this effect only handles the back-to-top button.
  useEffect(() => {
    const $ = window.$;
    if (!$) return;

    const spinnerTimer = setTimeout(() => {
      $("#spinner").removeClass("show");
    }, 1);

    let ticking = false;

    const applyScrollState = () => {
      ticking = false;
      const scrollTop = $(window).scrollTop();
      $(".back-to-top").toggle(scrollTop > 300);
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(applyScrollState);
      }
    };

    $(window).on("scroll.layout", handleScroll);
    applyScrollState(); // sync initial state instead of waiting for the first scroll event

    return () => {
      clearTimeout(spinnerTimer);
      $(window).off("scroll.layout");
    };
  }, []);

  return (
    <>
      <Analytics />
      <Spinner />
      <Header />
      {/* Every route is lazy-loaded (src/App.js). The error boundary keeps the
          header and footer up if a page crashes or its chunk fails to download;
          keyed on the path so moving to another page clears it. The loading
          fallback holds the page height and only shows a spinner if a chunk
          takes longer than a moment, so fast navigations don't flicker.
          <main> marks the page's own content for screen readers and
          "skip to content" tools; the header and footer stay outside it. */}
      <main id="main-content">
      <RouteErrorBoundary key={location.pathname}>
        <Suspense
          fallback={
            <div className="route-loading" role="status">
              <span className="route-loading-ring" aria-hidden="true" />
              <span className="visually-hidden">Loading page…</span>
            </div>
          }
        >
          <RouteWowSync pathname={location.pathname}>
            <Outlet />
          </RouteWowSync>
        </Suspense>
      </RouteErrorBoundary>
      </main>
      <Footer />
      <BackToTop />
      {transitionPopupDue(location.pathname) && (
        <Suspense fallback={null}>
          <TransitionMessage
            onDone={() => {
              markTransitionHandled();
              setMessageHandled(true);
            }}
          />
        </Suspense>
      )}
    </>
  );
}

export default Layout;
