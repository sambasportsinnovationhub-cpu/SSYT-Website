import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import LeadershipGrid from "../components/LeadershipGrid";
import TeamMemberCard from "../components/TeamMemberCard";
import { TEAM } from "../data/team";

function Team() {
  return (
    <div>
      <Seo
        title="Our Team"
        description="Meet the leadership and team behind SambaSports Youth Trust's sports, media, creative arts, safeguarding, and mentorship programs in Kwale County, Kenya."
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
      {/* Leadership Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 500}}>
            <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ LEADERSHIP STRUCTURE ✦</span>
            <h2 className="display-6 mb-3">Meet Our Able Leadership</h2>
          </div>
          <LeadershipGrid />
        </div>
      </div>
      {/* Leadership End */}
      {/* Team Grid Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 500}}>
            <span className="badge rounded-pill px-3 py-2 mb-3" style={{backgroundColor: "var(--brand-gold)"}}>✦ TEAM MEMBERS ✦</span>
            <h2 className="display-6 mb-3">Meet Our Dedicated Team</h2>
            <p className="text-muted">The passionate individuals driving our mission forward</p>
          </div>
          <div className="row g-4 justify-content-center">
            {TEAM.map((member) => (
              <div className="col-lg-3 col-md-6" key={member.name}>
                <TeamMemberCard member={member} variant="team" />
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
