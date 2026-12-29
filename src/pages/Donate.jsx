import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import BankDetails from "../components/BankDetails";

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
              <p className="mb-4">Every contribution helps SambaSports Youth Trust run our Sports for Development programs - sports, arts, mentorship, and life skills training that give young people in Kwale County real opportunities to grow. Your support goes directly toward equipment, events, and community initiatives.</p>
              <p className="mb-0">You can give by bank transfer using the account details here. After you send your gift, please let us know through our <Link className="text-danger fw-semibold" to="/contact">Contact page</Link> so we can thank you. This website does not take card or mobile-money payments.</p>
            </div>
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
              <BankDetails />
            </div>
          </div>
        </div>
      </div>
      {/* Donate End */}
    </div>
  );
}

export default Donate;
