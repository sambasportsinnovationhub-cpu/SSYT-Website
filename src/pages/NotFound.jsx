import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function NotFound() {
  return (
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
      <Seo
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Return to the SambaSports Youth Trust homepage or explore our programs, events, and ways to get involved."
        noindex
      />
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <i className="fas fa-exclamation-triangle display-1 text-primary"></i>
            <p className="display-1 fw-bold mb-0">404</p>
            <h1 className="mb-4">Page Not Found</h1>
            <p className="mb-4">We're sorry, the page you were looking for doesn't exist on our website. Head back to the homepage, or explore our programs and events.</p>
            <Link className="btn btn-outline-primary py-2 px-3" to="/">
              Go Back To Home
              <div className="d-inline-flex btn-sm-square bg-primary text-white rounded-circle ms-2">
                <i className="fa fa-arrow-right"></i>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
