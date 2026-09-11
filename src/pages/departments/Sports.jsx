import { Link } from "react-router-dom";
import useOwlCarousel from "../../hooks/useOwlCarousel";
import Seo from "../../components/Seo";

const TEAM = [
  { img: "Mwabugu Bakari.jpg", fallback: "team-1.jpg", name: "BAKARI MWABUGU", role: "Sports Coordinator", bio: "Bakari Mwabugu has over 10 years of experience in sports development and youth coaching." },
  { img: "Jumatatu Salim.jpg", fallback: "team-2.jpg", name: "JUMATATU SALIM", role: "Deputy Sports Coordinator", bio: "Jumatu Salim specializes in youth talent identification and development. He manages daily operations and coordinates with schools." },
  { img: "Thamuda Nondo.jpg", fallback: "team-3.jpg", name: "THAMUDA ALI", role: "Member", bio: "Thamuda Ali is a certified football referee. She officiates Fkf matches at county level." },
  { img: "Hamisi Hindi.jpg", fallback: "team-4.jpg", name: "HAMISI HINDI", role: "Member", bio: "Hamisi is a certified football referee." },
  { img: "Mwabugu Laki.jpg", fallback: "team-1.jpg", name: "MWABUGU LAKI", role: "Member", bio: "Mwabugu is a certified referee with experience in officiating tournaments." },
];

const EQUIPMENT = [
  "Football Jerseys & Kits",
  "Football Boots",
  "Volleyball & Nets",
  "Basketball & Hoops",
  "Athletics Gear",
  "Training Cones & Equipment",
];

const EVENTS = [
  { img: "event-olympics.jpg", fallback: "carousel-1.jpg", date: "August 2024", title: "SDGs Mini Olympics 2024", desc: "A five-day sports extravaganza promoting the Sustainable Development Goals through athletics, team sports, and educational workshops.", video: "dQw4w9WgXcQ" },
  { img: "event-football.jpg", fallback: "carousel-2.jpg", date: "October 2024", title: "Kwale Inter-School Football Tournament", desc: "Annual football tournament bringing together 32 schools from across Kwale County. Promotes teamwork, discipline, and healthy competition.", video: "dQw4w9WgXcQ" },
  { img: "event-marathon.jpg", fallback: "carousel-1.jpg", date: "December 2024", title: "Diani Beach Marathon & Fun Run", desc: "Annual marathon event promoting fitness and environmental awareness. Includes full marathon, half marathon, and 5K fun run.", video: "dQw4w9WgXcQ" },
  { img: "event-youth-camp.jpg", fallback: "carousel-2.jpg", date: "January 2025", title: "Annual Sports Talent ID Camp", desc: "Talent identification camp for young athletes aged 12-18. Scouts from various academies attend to discover future sports stars.", video: "dQw4w9WgXcQ" },
];

function Sports() {
  useOwlCarousel(".team-carousel", {
    loop: true,
    margin: 30,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    smartSpeed: 800,
    center: true,
    nav: true,
    navText: [
      '<i class="fas fa-chevron-left"></i>',
      '<i class="fas fa-chevron-right"></i>',
    ],
    dots: true,
    responsive: {
      0: { items: 1, margin: 15 },
      768: { items: 2, margin: 20 },
      992: { items: 3, margin: 30 },
    },
  });

  return (
    <div>
      <Seo
        title="Sports Department"
        description="SambaSports Youth Trust's Sports Department runs football, athletics, and basketball programs, tournaments, and talent identification camps for youth in Kwale County, Kenya."
        path="/departments/sports"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Sports Department</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><a className="text-white" href="#">Departments</a></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Sports</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Department Team Section - Carousel/Slideshow */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ OUR TEAM ✦</span>
            <h2 className="display-6 mb-3">Sports Department Team</h2>
            <p className="mx-auto" style={{maxWidth: 600}}>Meet the dedicated team behind our sports programs and initiatives</p>
          </div>
          <div className="team-carousel owl-carousel">
            {TEAM.map((member) => (
              <div className="card border-0 rounded-4 shadow-sm h-100 text-center" key={member.name}>
                <div className="card-body pt-4">
                  <img loading="lazy" src={`/img/${member.img}`} alt={member.name} className="team-avatar rounded-circle mx-auto mb-3" style={{width: 64, height: 64, objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = `/img/${member.fallback}`; }} />
                  <h4 className="fs-5">{member.name}</h4>
                  <p className="text-danger small mb-2">{member.role}</p>
                  <p className="text-muted small">{member.bio}</p>
                  <div className="mt-2">
                    <a href="#" className="btn btn-sm btn-outline-danger me-1"><i className="fab fa-twitter" /></a>
                    <a href="#" className="btn btn-sm btn-outline-danger me-1"><i className="fab fa-linkedin-in" /></a>
                    <a href="#" className="btn btn-sm btn-outline-danger"><i className="fas fa-envelope" /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Support Request Section - Equipment Donation */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ REQUEST SUPPORT ✦</span>
              <h2 className="display-6 mb-3">Need Sports Equipment?</h2>
              <p className="mb-4">We provide sports equipment support to teams, schools, and community groups on a <strong>first-come, first-serve basis</strong>.</p>
              <div className="card border-0 rounded-4 shadow-sm p-4">
                <h3 className="fs-4"><i className="fas fa-futbol me-2 text-danger" /> Available Equipment</h3>
                <ul className="list-unstyled mb-4">
                  {EQUIPMENT.map((item) => (
                    <li className="mb-2" key={item}><i className="fas fa-check-circle text-danger me-2" />{item}</li>
                  ))}
                </ul>
                <div className="bg-brand-cream rounded-4 p-3 mb-4">
                  <i className="fas fa-clock me-2 text-danger" />
                  <strong>First Come, First Serve Basis</strong>
                  <p className="mb-0 mt-2 small">Limited stock available. Applications are processed in order of receipt.</p>
                </div>
                <a href="https://forms.google.com/your-sports-equipment-form" className="btn btn-danger rounded-pill px-4 py-2 align-self-start" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-file-alt me-2" /> Apply for Support
                </a>
                <p className="mt-3 small mb-0">Click the button above to fill out our Google Form application</p>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="position-relative">
                <img loading="lazy" src="/img/sports-equipment.jpg" alt="Sports Equipment" className="img-fluid rounded-4 shadow" style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = '/img/carousel-1.jpg'; }} />
                <div className="position-absolute bottom-0 end-0 bg-danger text-white p-3 rounded-4 m-3" style={{maxWidth: 200}}>
                  <i className="fas fa-gift fa-2x mb-2" />
                  <h5 className="text-white mb-0">Limited Stock!</h5>
                  <small>Apply today while supplies last</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Sports Events Section - Smaller Cards */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">✦ OUR EVENTS ✦</span>
            <h2 className="display-6 mb-3">Sports Department Events</h2>
            <p className="mx-auto" style={{maxWidth: 600}}>Check out our past and upcoming sports events with video highlights</p>
          </div>
          <div className="row g-4">
            {EVENTS.map((event) => (
              <div className="col-lg-6" key={event.title}>
                <div className="card h-100 border-0 rounded-4 shadow-sm overflow-hidden hover-lift">
                  <img loading="lazy" src={`/img/${event.img}`} alt={event.title} className="w-100" style={{aspectRatio: '16 / 9', objectFit: 'cover'}} onError={(e) => { e.target.onerror = null; e.target.src = `/img/${event.fallback}`; }} />
                  <div className="card-body">
                    <span className="text-muted small"><i className="far fa-calendar-alt me-1" /> {event.date}</span>
                    <h3 className="fs-4 mt-2">{event.title}</h3>
                    <p className="text-muted">{event.desc}</p>
                    <div className="ratio ratio-16x9 rounded-4 overflow-hidden mb-3">
                      <iframe src={`https://www.youtube.com/embed/${event.video}`} title={event.title} allowFullScreen />
                    </div>
                    <Link className="btn btn-outline-danger rounded-pill px-4" to="/events">
                      Learn More <i className="fas fa-arrow-right ms-2" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5 wow fadeInUp" data-wow-delay="0.5s">
            <Link className="btn btn-outline-danger py-3 px-5" to="/events">
              View All Events <i className="fas fa-arrow-right ms-2" />
            </Link>
          </div>
        </div>
      </div>
      {/* Call to Action */}
      <div className="container-xxl py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center wow fadeInUp" data-wow-delay="0.1s">
              <div className="rounded-4 p-5 bg-brand-gradient-green">
                <h2 className="mb-3 text-white">Join Our Sports Programs</h2>
                <p className="mb-4 text-white-50">Whether you want to participate, volunteer, or support, there's a place for you in our sports family.</p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link className="btn btn-warning rounded-pill px-4 py-2 fw-bold" to="/contact">
                    <i className="fas fa-hand-peace me-2" /> Get Involved
                  </Link>
                  <a href="https://forms.google.com/your-sports-equipment-form" className="btn btn-warning rounded-pill px-4 py-2 fw-bold" target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-gift me-2" /> Support Equipment
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sports;
