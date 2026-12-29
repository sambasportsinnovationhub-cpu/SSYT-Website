import { Component } from "react";
import { Link } from "react-router-dom";

// Catches a render-time crash, or a failed lazy-chunk download, in the
// current route. The header and footer stay up, and the visitor sees a way
// forward instead of a blank page. Layout gives this a `key` of the pathname,
// so navigating anywhere else resets it.
//
// A ChunkLoadError usually means the site was redeployed while the tab was
// open (the old chunk file names no longer exist), so a reload fixes it.
class RouteErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error("Page failed to render:", error, info?.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const chunkFailed =
      error?.name === "ChunkLoadError" || /Loading (CSS )?chunk [\w-]+ failed/i.test(error?.message || "");

    return (
      <div className="container-xxl py-5" role="alert">
        <div className="container text-center py-5" style={{ maxWidth: 640 }}>
          <i className="fas fa-exclamation-circle fa-3x text-danger mb-4" aria-hidden="true" />
          <h1 className="display-6 mb-3">
            {chunkFailed ? "This page didn't load" : "Something went wrong on this page"}
          </h1>
          <p className="mb-4">
            {chunkFailed
              ? "Your connection may have dropped, or the website was just updated. Reloading usually fixes it."
              : "Sorry, this page ran into a problem. Please try reloading it, or go back to the home page."}
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <button type="button" className="btn btn-danger rounded-pill px-4" onClick={() => window.location.reload()}>
              Reload the page
            </button>
            <Link to="/" className="btn btn-outline-danger rounded-pill px-4">Go to the home page</Link>
          </div>
        </div>
      </div>
    );
  }
}

export default RouteErrorBoundary;
