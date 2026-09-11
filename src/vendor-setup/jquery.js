import $ from "jquery";

// Owl Carousel reads window.jQuery directly (it's a plain script, not a
// CommonJS module), so this assignment has to happen as this module's own
// top-level code, before anything that imports this module for its side effect.
window.$ = window.jQuery = $;

export default $;
