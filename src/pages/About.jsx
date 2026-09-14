import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function About() {
  return (
    <div>
      <Seo
        title="About Us"
        description="Learn about SambaSports Youth Trust's mission, vision, pillars, and Sports for Development (S4D) model empowering young people in Kwale County, Kenya since 2018."
        path="/about"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">About Us</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">About Us</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Vision & Mission Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="card h-100 border-0 border-bottom-4 border-brand-red bg-brand-cream rounded-4 shadow-sm hover-lift">
                <div className="card-body text-center p-4 p-lg-5">
                  <i className="fas fa-eye fa-3x text-danger mb-3" />
                  <h2 className="card-title text-brand-green mb-4">Our Vision</h2>
                  <p className="card-text fs-5">A safe and secure world full of possibilities for young people.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="card h-100 border-0 border-bottom-4 border-brand-red bg-brand-cream rounded-4 shadow-sm hover-lift">
                <div className="card-body text-center p-4 p-lg-5">
                  <i className="fas fa-bullseye fa-3x text-danger mb-3" />
                  <h2 className="card-title text-brand-green mb-4">Our Mission</h2>
                  <p className="card-text fs-5">To inspire &amp; influence young people by providing opportunities to grow, learn, and express themselves through structured programs in sports, education, and mentorship.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our Story / Background Section */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <h2 className="text-brand-green display-6 mb-4">Colouring The World Of Young People</h2>
              <p className="mb-3 lh-lg">SambaSports is a youth-centered, non-partisan Organization founded in <strong className="text-danger">February 2018 in Kwale County, Kenya</strong>. Our mission is to inspire and influence behavioral transformation in adolescents and youth through <strong>Sports for Development (S4D)</strong>.</p>
              <p className="mb-3 lh-lg">The S4D model integrates sports, arts, mentorship, life skills training, and value-based education to create transformative opportunities for young people.</p>
              <p className="lh-lg">We are committed to creating safe spaces for young people, fostering social cohesion, and empowering communities through innovative interventions.</p>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="hover-zoom-img rounded-4 shadow overflow-hidden">
                <img loading="lazy" src="/img/our story.jpg" alt="SambaSports Youth Innovation" className="img-fluid w-100" style={{ objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our Pillars Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <h2 className="text-brand-green display-6 mb-4">Our Pillars</h2>
            <p className="mx-auto" style={{ maxWidth: 600 }}>The core principles that guide everything we do</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 rounded-4 text-center text-white bg-brand-gradient-green hover-lift">
                <div className="card-body p-4">
                  <div className="display-4 text-white-50 mb-3">01</div>
                  <h4 className="mb-3 text-white">Inspiring Wellness</h4>
                  <p className="mb-0">Inspiring wellness and influencing behavioral transformation in Young People.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 rounded-4 text-center text-white bg-brand-gradient-green hover-lift">
                <div className="card-body p-4">
                  <div className="display-4 text-white-50 mb-3">02</div>
                  <h4 className="mb-3 text-white">Mitigating Vulnerabilities</h4>
                  <p className="mb-0">Mitigating Vulnerabilities of Young People, from within their localities.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 rounded-4 text-center text-white bg-brand-gradient-green hover-lift">
                <div className="card-body p-4">
                  <div className="display-4 text-white-50 mb-3">03</div>
                  <h4 className="mb-3 text-white">Colouring Their World</h4>
                  <p className="mb-0">Colouring the World of Young People.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our Work Ethics Section */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <h2 className="text-brand-green display-6 mb-4">Our Work Ethics</h2>
            <p className="mx-auto" style={{ maxWidth: 600 }}>The values that drive our team and shape our impact</p>
          </div>
          <div className="row g-4">
            {[
              "Agency for Change",
              "Utmost Integrity",
              "Self Discipline",
              "Respect For Diversity",
              "Team Work",
              "Pro-activity - Go beyond",
              "Role Modelling",
            ].map((label, i) => (
              <div className="col-lg-3 col-md-4 col-sm-6" key={label}>
                <div className="card h-100 border-0 border-bottom-4 border-danger rounded-4 shadow-sm text-center hover-lift">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center justify-content-center bg-danger text-white rounded-circle mx-auto mb-3 fw-bold" style={{ width: 40, height: 40 }}>{i + 1}</div>
                    <h5 className="mb-0">{label}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Strategic Focus Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <h2 className="text-brand-green display-6 mb-4">Strategic Focus (2024-2028)</h2>
            <p className="mx-auto" style={{ maxWidth: 600 }}>Our roadmap for creating lasting impact in the community</p>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 border-start-4 border-danger rounded-4 bg-light hover-lift">
                <div className="card-body p-4">
                  <i className="fas fa-rocket fa-2x text-danger mb-3" />
                  <h4>Youth Empowerment</h4>
                  <p className="mb-0">Life skills training, mentorship, and career guidance.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 border-start-4 border-danger rounded-4 bg-light hover-lift">
                <div className="card-body p-4">
                  <i className="fas fa-handshake fa-2x text-danger mb-3" />
                  <h4>Community Cohesion</h4>
                  <p className="mb-0">Peacebuilding through sports, interfaith dialogues, and social inclusion programs.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 border-start-4 border-danger rounded-4 bg-light hover-lift">
                <div className="card-body p-4">
                  <i className="fas fa-leaf fa-2x text-danger mb-3" />
                  <h4>Environmental Sustainability</h4>
                  <p className="mb-0">Climate action projects, waste management, and green partnerships.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 border-start-4 border-danger rounded-4 bg-light hover-lift">
                <div className="card-body p-4">
                  <i className="fas fa-heartbeat fa-2x text-danger mb-3" />
                  <h4>Wellness &amp; Mental Health</h4>
                  <p className="mb-0">Trauma healing, relational wellness, and psychosocial support.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 border-start-4 border-danger rounded-4 bg-light hover-lift">
                <div className="card-body p-4">
                  <i className="fas fa-trophy fa-2x text-danger mb-3" />
                  <h4>Talent Development</h4>
                  <p className="mb-0">Establishing a Sports for Development Resource Center for nurturing marketable talents.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* YouTube Story Video Section */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <h2 className="text-brand-green display-6 mb-4">Our Journey, Impact &amp; Vision</h2>
              <p className="mb-3 lh-lg">Watch this video to learn about how SambaSports Youth Trust was founded in 2018, the challenges we've overcome, the lives we've transformed, and our ambitious vision for the future of young people in Kenya.</p>
              <div className="mt-4">
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-check-circle text-danger me-3 fa-2x" />
                  <span>How it all began in Kwale County</span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-check-circle text-danger me-3 fa-2x" />
                  <span>Our Sports for Development (S4D) approach</span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-check-circle text-danger me-3 fa-2x" />
                  <span>Impact stories from the community</span>
                </div>
                <div className="d-flex align-items-center">
                  <i className="fas fa-check-circle text-danger me-3 fa-2x" />
                  <span>Our vision for the next 5 years</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="ratio ratio-16x9 rounded-4 shadow overflow-hidden">
                <iframe src="https://www.youtube.com/embed/YOUR_VIDEO_ID_PLACEHOLDER" title="SambaSports Youth Trust - Our Story" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen>
                </iframe>
              </div>
              <p className="text-center text-muted mt-3 small">
                <i className="fas fa-info-circle me-1" /> Replace "YOUR_VIDEO_ID_PLACEHOLDER" with your actual YouTube video ID
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* IMPACT SECTION - NEWLY ADDED */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <h2 className="text-brand-green display-6 mb-4">Making a Difference, One Life at a Time</h2>
            <p className="mx-auto" style={{ maxWidth: 600 }}>Since 2018, we've been transforming communities and empowering young people across Kwale County and beyond.</p>
          </div>
          <div className="row g-4">
            {[
              { icon: "fa-users", target: 5000, title: "Youth Reached", text: "Young people empowered through sports and mentorship programs" },
              { icon: "fa-chalkboard-teacher", target: 25, title: "Partner Schools", text: "Educational institutions benefiting from our mentorship programs" },
              { icon: "fa-hand-holding-heart", target: 15, title: "Active Projects", text: "Ongoing initiatives in education, environment, and youth development" },
              { icon: "fa-globe-africa", target: 8, title: "Global Partners", text: "International organizations supporting our mission" },
            ].map((item) => (
              <div className="col-lg-3 col-md-6" key={item.title}>
                <div className="card h-100 border-0 border-bottom-4 border-danger rounded-4 shadow-sm text-center hover-lift">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center justify-content-center bg-brand-cream rounded-circle mx-auto mb-3" style={{ width: 80, height: 80 }}>
                      <i className={`fas ${item.icon} fa-3x text-danger`} />
                    </div>
                    <div className="display-6 text-danger mb-1">
                      <span className="counter" data-target={item.target}>0</span>+
                    </div>
                    <h4 className="text-brand-green fs-5 fw-bold mb-2">{item.title}</h4>
                    <p className="text-muted small mb-0">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center wow fadeInUp" data-wow-delay="0.1s">
              <div className="rounded-4 shadow-sm p-5 bg-brand-gradient-cream border border-warning">
                <h2 className="text-brand-green mb-3">Join Us in Colouring the World of Young People</h2>
                <p className="text-secondary mb-4">Together, we can create a safe and secure world full of possibilities for every young person in Kenya.</p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link className="btn btn-outline-danger py-2 px-4 fw-bold" to="/contact">Get Involved</Link>
                  <Link className="btn btn-outline-danger py-2 px-4 fw-bold" to="/donate">Support Our Work</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
