import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  "nav-item nav-link" + (isActive ? " active" : "");

function Header() {
  return (
    <div className="container-fluid fixed-top px-0 wow fadeIn" data-wow-delay="0.1s">
      <nav className="navbar navbar-expand-lg navbar-dark py-lg-0 px-lg-5 wow fadeIn" data-wow-delay="0.1s">
        <Link to="/" className="navbar-brand ms-4 ms-lg-0">
          <img src="/img/sambasports-logo.jpg" alt="SambaSports Youth Trust" className="img-fluid" width={220} height={73} style={{ maxWidth: "190px", height: "auto", aspectRatio: "500 / 165" }} />
        </Link>
        <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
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
