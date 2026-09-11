import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function Donate() {
  return (
    <div>
      <Seo
        title="Donate"
        description="Support SambaSports Youth Trust's work empowering young people through sports, education, and community development in Kwale County, Kenya."
        path="/donate"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Donate</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Donate</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      {/* Donate Start */}
      <div className="container-fluid py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
              <div className="d-inline-block rounded-pill bg-secondary text-danger py-1 px-3 mb-3">Donate Now</div>
              <h2 className="display-6 mb-5">Help Us Colour the World of Young People</h2>
              <p className="mb-0">Every contribution helps SambaSports Youth Trust run our Sports for Development programs - sports, arts, mentorship, and life skills training that give young people in Kwale County real opportunities to grow. Your support goes directly toward equipment, events, and community initiatives.</p>
            </div>
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
              <div className="h-100 bg-danger p-5">
                <form>
                  <div className="row g-3">
                    <div className="col-12">
                      <div className="form-floating">
                        <input type="text" className="form-control bg-light border-0" id="name" placeholder="Your Name" />
                        <label htmlFor="name">Your Name</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <input type="email" className="form-control bg-light border-0" id="email" placeholder="Your Email" />
                        <label htmlFor="email">Your Email</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="btn-group d-flex justify-content-around">
                        <input type="radio" className="btn-check" name="btnradio" id="btnradio1" defaultChecked />
                        <label className="btn btn-light py-3" htmlFor="btnradio1">$10</label>
                        <input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
                        <label className="btn btn-light py-3" htmlFor="btnradio2">$20</label>
                        <input type="radio" className="btn-check" name="btnradio" id="btnradio3" />
                        <label className="btn btn-light py-3" htmlFor="btnradio3">$30</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <button className="btn btn-danger px-5" style={{height: 60}}>
                        Donate Now
                        <div className="d-inline-flex btn-sm-square bg-white text-danger rounded-circle ms-2">
                          <i className="fa fa-arrow-right" />
                        </div>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Donate End */}
    </div>
  );
}

export default Donate;
