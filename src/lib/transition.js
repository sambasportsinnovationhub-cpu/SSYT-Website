// The 2026 → 2027 New Year message: a temporary feature, not a permanent page.
// Layout.jsx imports only this tiny file to decide whether to show the popup;
// the message's text and photos live in src/data/transition.js and load with
// the popup or the page.
//
// It expires four months after it was posted (2 January 2027). From the expiry
// date on, the popup stops appearing and /transition-2026-2027 shows the
// NotFound page, with no code change needed. To take it down for good, delete
// the route in App.js, the popup lines in Layout.jsx, this file,
// src/data/transition.js, src/components/TransitionMessage.jsx,
// src/pages/Transition.jsx, the "New Year message" block in theme.css and
// public/img/transition-2027/.

export const TRANSITION_PATH = "/transition-2026-2027";
export const TRANSITION_POSTED = "2027-01-02";
export const TRANSITION_EXPIRES = "2027-05-02";

// Midnight East Africa Time (UTC+3) on the expiry date.
const EXPIRES_AT = new Date(`${TRANSITION_EXPIRES}T00:00:00+03:00`).getTime();

export function transitionIsLive(now = Date.now()) {
  return now < EXPIRES_AT;
}

// When the popup shows (the user's rule, 2027-01-02): only when someone opens
// the site by its address, i.e. the page load starts at "/". It shows once per
// visit: after the visitor closes it or presses Read More, it doesn't return
// while they browse. Their next visit (a fresh load of the site) shows it
// again. Nothing is stored in the browser; this flag lives only in memory.
const ENTRY_PATH = typeof window !== "undefined" ? window.location.pathname : "";
let handledThisVisit = false;

export function transitionPopupDue(pathname) {
  return transitionIsLive() && ENTRY_PATH === "/" && pathname === "/" && !handledThisVisit;
}

export function markTransitionHandled() {
  handledThisVisit = true;
}
