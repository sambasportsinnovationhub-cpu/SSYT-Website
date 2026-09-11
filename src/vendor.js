// Bundles jQuery, Bootstrap's JS, WOW.js and Owl Carousel into the app's own
// webpack bundle instead of loading them as separate blocking <script> tags.
// Previously those 4 scripts were synchronous, non-deferred tags at the end
// of index.html, which forced the browser to fetch and execute all of them
// (2 of them from external CDNs) before it could even start running React's
// own (deferred) bundle - delaying first render. Importing them here makes
// them part of the same deferred bundle, in guaranteed execution order,
// with no separate network round trips.
//
// Import order matters: ./vendor-setup/jquery must run before "owl.carousel",
// since Owl Carousel reads window.jQuery directly rather than requiring it.
import "./vendor-setup/jquery";
import "owl.carousel";
import * as bootstrap from "bootstrap";
import { WOW } from "wowjs";

window.bootstrap = bootstrap;
window.WOW = WOW;
