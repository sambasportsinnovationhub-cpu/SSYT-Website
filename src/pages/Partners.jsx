import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PartnerBadge from "../components/PartnerBadge";
import { PARTNER_COUNT, PARTNER_GROUPS } from "../data/partners";

function Partners() {
  return (
    <div>
      <Seo
        title="Our Partners"
        description="The government bodies, commissions, UN agencies, international partners, corporates, civil society, media and arts groups that work with and support SambaSports Youth Trust."
        path="/partners"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-0 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Our Partners</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Our Partners</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="partners-intro">
        <div className="container py-5">
          <div className="text-center mx-auto" style={{ maxWidth: 720 }}>
            <span className="stories-eyebrow"><i className="fas fa-handshake" aria-hidden="true" />Partners &amp; Funders</span>
            <h2 className="display-6 mb-3">Stronger Together</h2>
            <p className="mb-4">
              Our work with young people is possible because of the {PARTNER_COUNT} organisations, from
              government and UN bodies to local troupes and radio stations, who stand with us.
            </p>
          </div>
          <nav className="partners-jump" aria-label="Partner categories">
            {PARTNER_GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`} onClick={(e) => {
                e.preventDefault();
                document.getElementById(g.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}>
                <i className={`fas ${g.icon}`} aria-hidden="true" />
                {g.title}
                <span className="partners-jump-count">{g.partners.length}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container py-5">
        {PARTNER_GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="partners-group" aria-labelledby={`${g.id}-title`}>
            <div className="partners-group-head">
              <span className="partners-group-icon" aria-hidden="true"><i className={`fas ${g.icon}`} /></span>
              <h2 id={`${g.id}-title`}>{g.title}</h2>
              <span className="partners-group-count">{g.partners.length} partners</span>
            </div>
            <ul className="partners-grid">
              {g.partners.map((p) => (
                <li key={p.name} className="partner-tile">
                  <span className="partner-tile-mark"><PartnerBadge partner={p} /></span>
                  <span className="partner-tile-text">
                    <strong>{p.name}</strong>
                    {p.full && <small>{p.full}</small>}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="partners-cta">
          <div>
            <h2>Partner With Us</h2>
            <p className="mb-0">Organisations, schools, government and businesses: let's work together for young people.</p>
          </div>
          <Link to="/get-involved/partner" className="story-help-btn">Become a Partner <i className="fas fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  );
}

export default Partners;
