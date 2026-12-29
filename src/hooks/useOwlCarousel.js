import { useEffect } from "react";
// Owl Carousel is imported here, not in src/vendor.js, so webpack puts it in
// a shared on-demand chunk that loads only with the pages that use this hook
// (Home, Testimonial, Sports, Media). It reads window.jQuery when it
// evaluates, which the main bundle (src/vendor.js) has already set up.
import "owl.carousel";

// Initializes a jQuery owlCarousel instance on the given selector after mount,
// and destroys it on unmount/re-run so navigating between routes doesn't leak instances.
function useOwlCarousel(selector, options) {
  useEffect(() => {
    const $ = window.$;
    if (!$ || !$.fn || !$.fn.owlCarousel) return;

    const $el = $(selector);
    if ($el.length === 0) return;

    $el.owlCarousel(options);

    return () => {
      if ($el.data("owl.carousel")) {
        $el.trigger("destroy.owl.carousel");
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selector]);
}

export default useOwlCarousel;
