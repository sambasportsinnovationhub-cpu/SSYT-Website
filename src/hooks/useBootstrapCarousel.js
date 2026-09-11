import { useEffect, useRef } from "react";

// Explicitly instantiates the Bootstrap 5 carousel via JS API instead of
// relying on the data-bs-ride autoplay scan, which only runs once on window "load"
// and may fire before this React content has mounted.
function useBootstrapCarousel(options) {
  const ref = useRef(null);

  useEffect(() => {
    const bootstrap = window.bootstrap;
    if (!bootstrap || !ref.current) return;

    const instance = new bootstrap.Carousel(ref.current, {
      interval: 5000,
      ride: "carousel",
      ...options,
    });

    return () => instance.dispose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}

export default useBootstrapCarousel;
