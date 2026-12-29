import { Link } from "react-router-dom";
import Seo from "../components/Seo";

// The privacy policy from the organization's earlier website
// (sambasports.org/privacy-policy), copied word for word at the user's
// request on 2026-12-29. Only the bold lead-ins were made headings. It
// describes the old site, so the note at the top says the Terms &
// Conditions (/terms, sections 5-8) take precedence where the two differ.
function PrivacyPolicy() {
  return (
    <div>
      <Seo
        title="Privacy Policy"
        description="The SambaSports privacy policy: how information you give us through this website is used and protected, and how cookies are used."
        path="/privacy-policy"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Privacy Policy</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Privacy Policy</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 terms-body">
              <p className="bg-light rounded p-4 mb-4">
                <strong>Please note:</strong> this privacy policy was first published on our earlier website,
                sambasports.org. Our <Link to="/terms">Terms &amp; Conditions</Link> (sections 5 to 8)
                explain in detail how this website handles personal data, cookies and your rights under the
                Data Protection Act, 2019. Where the two differ, the Terms &amp; Conditions apply.
              </p>

              <p>
                This privacy policy describes how sambasports.org uses and protects any information that you
                give sambasports.org when you use this website.
              </p>
              <p>
                sambasports.org is committed to ensuring that your privacy is protected. Should we ask you to
                provide certain information by which you can be identified when using this website, and then
                you can be assured that it will only be used in accordance with this privacy statement?
                sambasports.org may change this policy from time to time by updating this page. You should
                check this page from time to time to ensure that you are happy with any changes.
              </p>
              <p>This policy is effective from (17/12/2018).</p>

              <h2>What we collect</h2>
              <p>
                We may collect the following information: name and job title contact information, including
                email address demographic information, such as postcode, preferences and interests, other
                information relevant to customer surveys and/or offers.
              </p>

              <h2>What we do with the information we gather</h2>
              <p>
                We require this information to understand your needs and provide you with a better service,
                particularly for the following reasons: Internal record keeping we may use the information to
                improve our products and services. We may periodically send promotional emails about new
                products, special offers, or other information which we think you may find interesting, using
                the email address which you have provided.
              </p>
              <p>
                From time to time, we may also use your information to contact you for market research
                purposes. We may contact you by email, phone, fax or mail. We may use the information to
                customise the website according to your interests.
              </p>

              <h2>Security</h2>
              <p>
                We are committed to ensuring that your information is secure. In order to prevent unauthorised
                access or disclosure, we have put in place suitable physical, electronic and managerial
                procedures to safeguard and secure the information we collect online.
              </p>

              <h2>How we use cookies</h2>
              <p>
                A cookie is a small file that asks permission to be placed on your computer’s hard drive. Once
                you agree, the file is added and the cookie helps analyze web traffic or lets you know when you
                visit a particular site. Cookies allow web applications to respond to you as an individual. The
                web application can tailor its operations to your needs, likes and dislikes by gathering and
                remembering information about your preferences. We use traffic log cookies to identify which
                pages are being used. This helps us analyze data about web page traffic and improve our website
                in order to tailor it to customer needs. We only use this information for statistical analysis
                purposes and then the data is removed from the system. Overall, cookies help us provide you with
                a better website by enabling us to monitor which pages you find useful and which you do not. A
                cookie in no way gives us access to your computer or any information about you, other than the
                data you choose to share with us. You can choose to accept or decline cookies. Most web browsers
                automatically accept cookies, but you can usually modify your browser setting to decline cookies
                if you prefer. This may prevent you from taking full advantage of the website.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
