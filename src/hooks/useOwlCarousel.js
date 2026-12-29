import { useEffect } from "react";

// Owl Carousel is loaded on demand, the first time a page with a carousel
// mounts (Home, Testimonial), so it stays out of the main bundle. Home is in
// the main bundle (see src/App.js) and its carousels are all below the fold,
// so they can start a moment after the page renders. Owl reads window.jQuery
// when it evaluates, which the main bundle (src/vendor.js) has already set up.
let owlLoading = null;
function loadOwl() {
  if (!owlLoading) {
    owlLoading = import("owl.carousel").catch((err) => {
      owlLoading = null; // let the next page that needs it try again
      throw err;
    });
  }
  return owlLoading;
}

// Initializes a jQuery owlCarousel instance on the given selector after mount,
// and destroys it on unmount/re-run so navigating between routes doesn't leak
// instances. If the page unmounts before Owl has loaded, nothing is set up.
function useOwlCarousel(selector, options) {
  useEffect(() => {
    let cancelled = false;
    let $el = null;

    loadOwl()
      .then(() => {
        if (cancelled) return;
        const $ = window.$;
        if (!$ || !$.fn || !$.fn.owlCarousel) return;
        const $found = $(selector);
        if ($found.length === 0) return;
        // Owl builds its arrows as <button role="presentation">, a focusable
        // control hidden from assistive tech (an accessibility error), so
        // build plain buttons instead, and name any arrow whose navText has
        // no text of its own.
        $found.owlCarousel({ navElement: 'button type="button"', ...options });
        $found.find(".owl-prev, .owl-next").each(function () {
          if (this.textContent.trim()) return;
          this.setAttribute("aria-label", this.classList.contains("owl-prev") ? "Previous slide" : "Next slide");
          $(this).find("i").attr("aria-hidden", "true");
        });
        $el = $found;
      })
      .catch(() => {
        // Chunk failed to download (e.g. offline). The rest of the page still
        // works; the carousel just stays uninitialised.
      });

    return () => {
      cancelled = true;
      if ($el && $el.data("owl.carousel")) {
        $el.trigger("destroy.owl.carousel");
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selector]);
}

export default useOwlCarousel;
