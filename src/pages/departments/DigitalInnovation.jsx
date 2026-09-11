import { Link } from "react-router-dom";
import Seo from "../../components/Seo";

const SKILLS = [
  { icon: "fa-code", title: "Coding", text: "Learn programming languages like HTML, CSS, JavaScript, Python, and more. Build websites and applications." },
  { icon: "fa-robot", title: "Robotics", text: "Introduction to robotics, building and programming robots. Hands-on learning with Arduino and sensors." },
  { icon: "fa-film", title: "Animation", text: "2D and 3D animation techniques. Create engaging animated content using industry-standard tools." },
  { icon: "fa-palette", title: "Graphic Design", text: "Learn design principles, Photoshop, Illustrator, and Canva. Create stunning visuals for any purpose." },
];

function DigitalInnovation() {
  return (
    <div>
      <Seo
        title="Digital Innovation & IT Department"
        description="SambaSports Youth Trust's Digital Innovation & IT Department teaches coding, robotics, animation, and graphic design, and runs a free community mini library in Kwale County, Kenya."
        path="/departments/digital-innovation"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Digital Innovation &amp; IT</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><a className="text-white" href="#">Departments</a></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Digital Innovation &amp; IT</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Department Lead Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ DEPARTMENT LEAD ✦</span>
            <h2 className="display-6 mb-3">Meet the Lead</h2>
            <p className="mx-auto" style={{maxWidth: 600}}>The innovator behind our digital transformation journey</p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.2s">
              <div className="card border-0 rounded-4 shadow-sm overflow-hidden">
                <div className="row g-0">
                  <div className="col-sm-5">
                    <img loading="lazy" src="/img/Mohamed Swabri.jpg" alt="Mohamed Swabri" className="w-100 h-100" style={{ aspectRatio: '1 / 1', objectFit: 'cover' }} onError={(e) => { e.target.onerror = null; e.target.src = '/img/team-1.jpg'; }} />
                  </div>
                  <div className="col-sm-7">
                    <div className="card-body">
                      <h3 className="fs-4">MOHAMED SWABRI</h3>
                      <p className="text-danger">Digital Innovation &amp; IT Lead</p>
                      <p className="text-muted">Mohamed is a passionate technologist dedicated to bridging the digital divide in Kwale County. He leads digital literacy programs and innovation initiatives, helping community members gain essential tech skills for the modern world.</p>
                      <div className="mt-3">
                        <a href="https://x.com/Swabri_Mohamed" className="btn btn-sm btn-outline-danger me-2"><i className="fab fa-twitter" /></a>
                        <a href="https://www.linkedin.com/in/mohamed-swabri-8132b1300" className="btn btn-sm btn-outline-danger me-2"><i className="fab fa-linkedin-in" /></a>
                        <a href="mailto:sambasports.innovationhub@gmail.com" className="btn btn-sm btn-outline-danger"><i className="fas fa-envelope" /></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Skills We Teach Section */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ WHAT WE TEACH ✦</span>
            <h2 className="display-6 mb-3">Digital Literacy &amp; Innovation Skills</h2>
            <p className="mx-auto" style={{maxWidth: 600}}>Empowering the community with essential tech skills for the future</p>
          </div>
          <div className="row g-4">
            {SKILLS.map((skill) => (
              <div className="col-md-6 col-lg-3" key={skill.title}>
                <div className="card h-100 border-0 rounded-4 shadow-sm text-center hover-lift">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center justify-content-center bg-brand-cream rounded-circle mx-auto mb-3" style={{ width: 70, height: 70 }}>
                      <i className={`fas ${skill.icon} fa-2x text-danger`} />
                    </div>
                    <h4 className="fs-5">{skill.title}</h4>
                    <p className="text-muted small mb-0">{skill.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Mini Library Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ MINI LIBRARY ✦</span>
              <h2 className="display-6 mb-3">Borrow Books for Free</h2>
              <p className="mb-4">We have a small library where community members can borrow books on a <strong>first-come, first-serve basis</strong>.</p>
              <Link className="btn btn-danger rounded-pill px-4 py-2 mt-4" to="/contact">
                <i className="fas fa-book me-2" /> Inquire About Borrowing
              </Link>
              <p className="mt-3 small">Visit our center in Kombani to browse available books</p>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="position-relative">
                <img loading="lazy" src="/img/mini-library.jpg" alt="Mini Library" className="img-fluid rounded-4 shadow" style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = '/img/carousel-1.jpg'; }} />
                <div className="position-absolute bottom-0 end-0 bg-danger text-white p-3 rounded-4 m-3" style={{maxWidth: 200}}>
                  <i className="fas fa-book fa-2x mb-2" />
                  <h5 className="text-white mb-0">Free Access!</h5>
                  <small>No membership fees</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Call to Action */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center wow fadeInUp" data-wow-delay="0.1s">
              <div className="rounded-4 p-5 bg-brand-gradient-green">
                <h2 className="mb-3 text-white">Want to Learn Digital Skills?</h2>
                <p className="mb-4 text-white-50">Join our free digital literacy programs and start your tech journey today</p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link className="btn btn-danger rounded-pill px-4 py-2" to="/contact">
                    <i className="fas fa-graduation-cap me-2" /> Enroll Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DigitalInnovation;
