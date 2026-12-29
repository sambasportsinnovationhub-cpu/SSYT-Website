import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  "nav-item nav-link" + (isActive ? " active" : "");

// On phones the menu is a Bootstrap collapse. Close it as soon as any link in
// the navbar (a menu item or the logo) is tapped, so the visitor doesn't have
// to press the menu button again. Listening for the tap rather than for the
// route change also closes it when the link is to the page already open. On
// desktop the menu is never "shown", so this does nothing there.
// Bootstrap 5.0.0 has no Collapse.getOrCreateInstance, hence the fallback.
function closeMobileMenu(e) {
  if (!e.target.closest("a")) return;
  const menu = document.getElementById("navbarCollapse");
  const Collapse = window.bootstrap && window.bootstrap.Collapse;
  if (!menu || !Collapse || !menu.classList.contains("show")) return;
  (Collapse.getInstance(menu) || new Collapse(menu, { toggle: false })).hide();
}

function Header() {
  return (
    <div className="container-fluid fixed-top px-0 wow fadeIn" data-wow-delay="0.1s">
      <nav className="navbar navbar-expand-lg navbar-dark py-lg-0 px-lg-5 wow fadeIn" data-wow-delay="0.1s" onClick={closeMobileMenu}>
        <Link to="/" className="navbar-brand ms-4 ms-lg-0">
          <img src="/img/sambasports-logo.webp" srcSet="/img/sambasports-logo-200.webp 200w, /img/sambasports-logo-380.webp 380w, /img/sambasports-logo.webp 500w" sizes="190px" alt="SambaSports Youth Trust" className="img-fluid" width={220} height={73} style={{ maxWidth: "190px", height: "auto", aspectRatio: "500 / 165" }} />
        </Link>
        <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav ms-auto p-4 p-lg-0">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <NavLink to="/programs" className={navLinkClass}>Programs</NavLink>
            <NavLink to="/service" className={navLinkClass}>Services</NavLink>
            <NavLink to="/events" className={navLinkClass}>Events</NavLink>
            <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact Us</NavLink>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
