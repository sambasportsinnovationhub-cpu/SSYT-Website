import { useEffect, useLayoutEffect, useRef, useState } from "react";

const format = (n) => n.toLocaleString("en-US");

// A number that counts up from 0 to `end` the first time it scrolls into
// view. It renders the real value by default, so the right figure shows
// wherever the animation can't run: no IntersectionObserver, reduced motion
// preferred, or before JavaScript runs.
function CountUp({ end, duration = 1500 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);
  const [animate, setAnimate] = useState(false);

  // Decide before the first paint, so the real value never flashes to 0.
  useLayoutEffect(() => {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduced) return;
    setAnimate(true);
    setValue(0);
  }, [end]);

  useEffect(() => {
    if (!animate || !ref.current) return undefined;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(end * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [animate, end, duration]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{format(value)}</span>
      <span className="visually-hidden">{format(end)}</span>
    </span>
  );
}

export default CountUp;
