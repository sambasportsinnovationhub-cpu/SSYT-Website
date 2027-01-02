import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { TRANSITION } from "../data/transition";
import { TRANSITION_PATH } from "../lib/transition";

// The New Year message popup: a modal in the middle of the screen over a
// blurred page. While it's open the page can't scroll or be used (#root is
// made inert); the visitor has to press X (or Esc) or "Read More". When it
// opens, it behaves like an incoming chat message: a moment of "typing" dots,
// then the photo and a few lines. Layout.jsx decides when it shows (see
// transitionPopupDue in src/lib/transition.js) and calls onDone when it's
// handled.

const ARRIVE_AFTER_MS = 700;
const TYPING_MS = 1000;

const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function TransitionMessage({ onDone }) {
  // "waiting" → "typing" → "shown" → "closing"
  const [stage, setStage] = useState("waiting");
  const dialogRef = useRef(null);
  const open = stage !== "waiting";

  // One timer per stage: each effect's cleanup only cancels its own timer.
  useEffect(() => {
    if (stage !== "waiting") return undefined;
    const t = setTimeout(() => setStage(reducedMotion() ? "shown" : "typing"), ARRIVE_AFTER_MS);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== "typing") return undefined;
    const t = setTimeout(() => setStage("shown"), TYPING_MS);
    return () => clearTimeout(t);
  }, [stage]);

  // While open: lock scrolling, make the page behind inert, and move focus
  // into the dialog. All of it is undone on close.
  useEffect(() => {
    if (!open) return undefined;
    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById("root");
    const gap = window.innerWidth - html.clientWidth; // scrollbar width, so the page doesn't jump
    const prev = { html: html.style.overflow, body: body.style.overflow, pad: body.style.paddingRight };
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    if (root) root.inert = true;
    const before = document.activeElement;
    dialogRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = prev.html;
      body.style.overflow = prev.body;
      body.style.paddingRight = prev.pad;
      if (root) root.inert = false;
      if (before && before !== document.body && document.contains(before)) before.focus?.({ preventScroll: true });
    };
  }, [open]);

  const close = () => {
    if (reducedMotion()) {
      onDone();
    } else {
      setStage("closing");
      setTimeout(onDone, 220);
    }
  };

  // Tab stays inside the dialog; Esc closes it.
  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll("button, a[href]");
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!open) return null;

  const { hero, popup } = TRANSITION;

  return createPortal(
    <div className={`tmsg-backdrop${stage === "closing" ? " is-closing" : ""}`}>
      <section
        ref={dialogRef}
        className="tmsg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tmsg-title"
        aria-describedby={stage === "shown" ? "tmsg-text" : undefined}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <header className="tmsg-head">
          <img className="tmsg-avatar" src="/logo192.png" width="44" height="44" alt="SambaSports Youth Trust" />
          <div className="tmsg-from">
            <h2 className="tmsg-name" id="tmsg-title">
              {popup.greeting} <span className="tmsg-spark" aria-hidden="true">✦</span>
            </h2>
            <p className="tmsg-sub">
              <span className="tmsg-dot" aria-hidden="true" />
              {popup.sub}
            </p>
          </div>
          <button type="button" className="tmsg-close" onClick={close} aria-label="Close the New Year message">
            <i className="fa fa-times" aria-hidden="true" />
          </button>
        </header>

        {stage === "typing" ? (
          <div className="tmsg-typing" role="status">
            <span /><span /><span />
            <span className="visually-hidden">New message arriving</span>
          </div>
        ) : (
          <div className="tmsg-body">
            <img className="tmsg-photo" src={hero.small} width="800" height="534" alt={hero.alt} />
            <div className="tmsg-bubble" id="tmsg-text">
              <p className="tmsg-lead">{popup.lead}</p>
              <ul className="tmsg-list">
                {popup.highlights.map((h) => (
                  <li key={h.icon}>
                    <i className={`fa ${h.icon}`} aria-hidden="true" />
                    <span>{h.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={TRANSITION_PATH} className="tmsg-read" onClick={onDone}>
              Read More <i className="fa fa-arrow-right ms-2" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
    </div>,
    document.body
  );
}

export default TransitionMessage;
