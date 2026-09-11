import { useEffect } from "react";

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
