import { Link } from "react-router-dom";
import useOwlCarousel from "../hooks/useOwlCarousel";
import Seo from "../components/Seo";

function Testimonial() {
  useOwlCarousel(".testimonial-carousel", {
    autoplay: false,
    smartSpeed: 1000,
    center: true,
    dots: false,
    loop: true,
    nav: true,
    navText: [
      '<i class="fas fa-chevron-left"></i>',
      '<i class="fas fa-chevron-right"></i>',
    ],
    responsive: {
      0: { items: 1 },
      768: { items: 2 },
    },
  });

  return (
    <div>
      <Seo
        title="Testimonials"
        description="Read what partners, parents, and community members say about SambaSports Youth Trust's impact in Kwale County, Kenya."
        path="/testimonial"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Testimonial</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Testimonial</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Testimonial Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 500}}>
            <div className="d-inline-block rounded-pill bg-secondary text-danger py-1 px-3 mb-3">Testimonial</div>
            <h2 className="display-6 mb-5">Trusted By Thousands Of People And Nonprofits</h2>
          </div>
          <div className="owl-carousel testimonial-carousel wow fadeInUp" data-wow-delay="0.1s">
            <div className="testimonial-item text-center">
              <div className="testimonial-avatar-placeholder rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: 100, height: 100}} role="img" aria-label={`Portrait placeholder for $' + alt + '`}>
                <i className="fas fa-user" aria-hidden="true" />
              </div>
              <div className="testimonial-text rounded text-center p-4">
                <p>You guys are exceptional in your youth Empowerment work through Sports. You have creatively used Sports, Fun and Games to influence youth to dream positively again.</p>
                <h5 className="mb-1">Joe Smith</h5>
                <span className="fst-italic">Manager, SHIFT, USA.</span>
              </div>
            </div>
            <div className="testimonial-item text-center">
              <div className="testimonial-avatar-placeholder rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: 100, height: 100}} role="img" aria-label={`Portrait placeholder for $' + alt + '`}>
                <i className="fas fa-user" aria-hidden="true" />
              </div>
              <div className="testimonial-text rounded text-center p-4">
                <p>I travel all the way from Mombasa to come to Kwale County, just to witness what SambaSports is doing with the young generation! For us in Mombasa County, we are jealous of what Mohamed Mwachausa is doing to Kwale community, transforming the lives of vulnerable youth through SambaSports. We see SambaSports as a mentorship hub, guiding youth to possibilities of rising to their dreams.</p>
                <h5 className="mb-1">Hon. Athman Mwamwiri</h5>
                <span className="fst-italic"> Mombasa County Assembly member</span>
              </div>
            </div>
            <div className="testimonial-item text-center">
              <div className="testimonial-avatar-placeholder rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: 100, height: 100}} role="img" aria-label={`Portrait placeholder for $' + alt + '`}>
                <i className="fas fa-user" aria-hidden="true" />
              </div>
              <div className="testimonial-text rounded text-center p-4">
                <p>SambaSports feels like home! I can't imagine going back to Durban, South Africa, after all this fun and excitement with the youth in the field. Your home based approach, care and humility makes them feel like a family .You truly give them a purpose for their existence. Kudos SambaSports.</p>
                <h5 className="mb-1">Nasiphi Nas Kafu</h5>
                <span className="fst-italic">Director, PeacePlayers, South Africa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Testimonial End */}
    </div>
  );
}

export default Testimonial;
