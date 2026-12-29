// Bundles jQuery, Bootstrap's JS and WOW.js into the app's own webpack
// bundle instead of loading them as separate blocking <script> tags.
// Previously those scripts were synchronous, non-deferred tags at the end
// of index.html, which forced the browser to fetch and execute all of them
// (2 of them from external CDNs) before it could even start running React's
// own (deferred) bundle - delaying first render. Importing them here makes
// them part of the same deferred bundle, in guaranteed execution order,
// with no separate network round trips.
//
// Bundle-size notes (2026-12-29):
// - Only the two Bootstrap plugins the site uses are imported: Collapse (the
//   mobile navbar toggle) and Carousel (the Home hero). Each dist module
//   registers its own data-bs-* click handlers. `import * as bootstrap` pulled
//   in all twelve plugins plus Popper.js, which nothing here uses. If a page
//   ever needs another plugin (Modal, Dropdown, Tooltip...), import it here too.
// - Owl Carousel is NOT imported here. It lives in hooks/useOwlCarousel.js, so
//   it loads only with the pages that have a carousel. It still needs
//   window.jQuery, which this file sets up first because it is in the main
//   bundle.
import "./vendor-setup/jquery";
import Collapse from "bootstrap/js/dist/collapse";
import Carousel from "bootstrap/js/dist/carousel";
import { WOW } from "wowjs";

window.bootstrap = { Collapse, Carousel };
window.WOW = WOW;
