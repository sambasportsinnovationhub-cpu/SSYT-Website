import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const TEAM = [
  { img: "Mohamed Mwachausa.jpg", name: "MOHAMED MWACHAUSA Hsc", role: "EXECUTIVE DIRECTOR & CO-FOUNDER", fb: "https://www.facebook.com/mmwachausa", tw: "https://x.com/S", ig: "#" },
  { img: "khakim mwatondo.jpg", name: "KHAKIM MWATONDO", role: "DEPUTY EXECUTIVE DIRECTOR", fb: "https://www.facebook.com/khakimm", tw: "#", ig: "#" },
  { img: "Cephas Juma.jpg", name: "CEPHAS JUMA", role: "PROGRAM COORDINATOR", fb: "#", tw: "#", ig: "#" },
  { img: "omar mwandaro.jpg", name: "OMAR MWANDARO", role: "FINANCE MANAGER", fb: "#", tw: "#", ig: "#" },
  { img: "Mark Safari Chanzi.jpg", name: "MARK SAFARI CHANZI", role: "ADMINISTRATOR", fb: "#", tw: "#", ig: "#" },
  { img: "neema mwawema.png", name: "NEEMA MWAWEMA", role: "ADMINISTRATIVE ASSISTANT", fb: "#", tw: "#", ig: "#" },
  { img: "Mwanaisha Kuwania.jpg", name: "MWANAISHA KUWANIA", role: "GENDER & SPECIAL PROGRAMS COORDINATOR", fb: "#", tw: "#", ig: "#" },
  { img: "Salim Malumbo.jpg", name: "SALIM MALUMBO", role: "MONITORING AND EVALUATION", fb: "#", tw: "#", ig: "#" },
  { img: "Amina Chombo.jpg", name: "AMINA CHOMBO", role: "HEAD OF MEDIA DEPT & PR", fb: "#", tw: "#", ig: "#" },
  { img: "Mwabugu Bakari.jpg", name: "MWABUGU BAKARI", role: "HEAD OF SPORTS DEPARTMENT", fb: "#", tw: "#", ig: "#" },
  { img: "Mohamed Swabri.jpg", name: "MOHAMED SWABRI", role: "HEAD OF DIGITAL INNOVATION & IT", fb: "https://www.facebook.com/Mohshanteh", tw: "https://x.com/Swabri_Mohamed", ig: "https://www.instagram.com/moshante27" },
  { img: "Partner.jpg", name: "MICHAEL TIMONAH", role: "PARTNERSHIPS LEAD", fb: "#", tw: "#", ig: "#", fallback: "/img/team-1.jpg" },
];

function Team() {
  return (
    <div>
      <Seo
        title="Our Team"
        description="Meet the team leading SambaSports Youth Trust's programs across sports, media, digital innovation, and community development in Kwale County, Kenya."
        path="/team"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Our Team</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Our Team</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Team Grid Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 500}}>
            <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ TEAM MEMBERS ✦</span>
            <h2 className="display-6 mb-3">Meet Our Dedicated Team</h2>
            <p className="text-muted">The passionate individuals driving our mission forward</p>
          </div>
          <div className="row g-4">
            {TEAM.map((member) => (
              <div className="col-lg-3 col-md-6" key={member.name}>
                <div className="card h-100 border-0 rounded-4 shadow-sm text-center hover-lift">
                  <div className="card-body pt-4">
                    <img
                      loading="lazy"
                      src={`/img/${member.img}`}
                      alt={member.name}
                      className="team-avatar rounded-circle mx-auto mb-3"
                      style={{ width: 64, height: 64, objectFit: "cover" }}
                      {...(member.fallback ? { onError: (e) => { e.target.onerror = null; e.target.src = member.fallback; } } : {})}
                    />
                    <h4 className="fs-5 mb-1">{member.name}</h4>
                    <p className="text-danger small mb-3">{member.role}</p>
                    <div className="d-flex justify-content-center gap-2">
                      <a className="btn btn-square btn-outline-danger" href={member.fb}><i className="fab fa-facebook-f" /></a>
                      <a className="btn btn-square btn-outline-danger" href={member.tw}><i className="fab fa-twitter" /></a>
                      <a className="btn btn-square btn-outline-danger" href={member.ig}><i className="fab fa-instagram" /></a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Team Grid End */}
    </div>
  );
}

export default Team;
