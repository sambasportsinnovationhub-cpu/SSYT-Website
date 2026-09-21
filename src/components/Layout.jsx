import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Spinner from "./Spinner";
import BackToTop from "./BackToTop";
import Analytics from "./Analytics";
import { pageview } from "../lib/analytics";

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

  // Scroll to top on route change (SPA equivalent of loading a new page)
  useEffect(() => {
    window.scrollTo(0, 0);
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
      <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
        <RouteWowSync pathname={location.pathname}>
          <Outlet />
        </RouteWowSync>
      </Suspense>
      <Footer />
      <BackToTop />
    </>
  );
}

export default Layout;
