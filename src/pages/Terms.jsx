import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const CONTACT_EMAIL = "info@sambasportsyouth.org";
const CONTACT_PHONE = "+254 793 834 390";

const SECTIONS = [
  { id: "about", title: "1. About These Terms" },
  { id: "who-we-are", title: "2. Who We Are" },
  { id: "use", title: "3. Using This Website" },
  { id: "content", title: "4. Our Content and Intellectual Property" },
  { id: "children", title: "5. Photos of Children and Young People" },
  { id: "privacy", title: "6. Privacy and Your Personal Data" },
  { id: "rights", title: "7. Your Data Protection Rights" },
  { id: "cookies", title: "8. Cookies and Analytics" },
  { id: "forms", title: "9. Forms, Bookings and Donations" },
  { id: "links", title: "10. Links to Other Websites" },
  { id: "liability", title: "11. Accuracy, Availability and Liability" },
  { id: "changes", title: "12. Changes to These Terms" },
  { id: "law", title: "13. Governing Law and Disputes" },
  { id: "contact", title: "14. Contact Us" },
];

function Terms() {
  return (
    <div>
      <Seo
        title="Terms & Conditions"
        description="Terms and conditions for using the SambaSports Youth Trust website, including how we handle personal data under the Constitution of Kenya and the Data Protection Act, 2019."
        path="/terms"
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">Terms &amp; Conditions</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">Terms &amp; Conditions</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 terms-body">
              <p>
                Please read these terms carefully. They explain the rules for using the SambaSports Youth Trust
                website and how we look after any personal information you share with us through it. They are
                written to respect the rights set out in the Constitution of Kenya, 2010 and to follow the Data
                Protection Act, 2019 and other laws of Kenya.
              </p>

              <nav aria-label="Terms and conditions contents" className="bg-light rounded p-4 mt-4 mb-4">
                <h2 className="h5 mb-3" style={{ marginTop: 0 }}>Contents</h2>
                <ul className="terms-toc">
                  {SECTIONS.map((s) => (
                    <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
                  ))}
                </ul>
              </nav>

              <h2 id="about">1. About These Terms</h2>
              <p>
                By using this website, and by continuing to use it, you agree to follow and be bound by these
                terms. Together with the privacy sections below (sections 5 to 8), they govern the relationship
                between SambaSports Youth Trust and you as a user of the website. If you do not agree with any
                part of them, please do not use the website. These terms apply to everyone who visits the site,
                wherever they are, and to every page on it.
              </p>

              <h2 id="who-we-are">2. Who We Are</h2>
              <p>
                This website is run by SambaSports Youth Trust ("we", "us", "our"), a youth-focused trust based
                in Kombani, Kwale County, Kenya, that uses sport for development to empower young people and
                their communities. Our work was started by young people and friends from Kwale County to
                inspire positive change in the lives of young boys and girls. We are also known as SambaSports
                Youth Agenda, the name used on our earlier website, sambasports.org. These terms replace the
                terms and conditions published there. For anything about these terms or your personal data, you can reach us using
                the details in <a href="#contact">section 14</a>.
              </p>

              <h2 id="use">3. Using This Website</h2>
              <p>You are welcome to browse, read and share links to our pages. When you use the website, you agree not to:</p>
              <ul>
                <li>use it in any way that breaks the laws of Kenya or the laws that apply where you are;</li>
                <li>
                  try to get unauthorised access to the website, its servers or any data, introduce viruses or
                  other harmful code, or disrupt how the site works. These acts may be offences under the
                  Computer Misuse and Cybercrimes Act, 2018;
                </li>
                <li>
                  use content from the site to spread hate speech, incite violence, or demean or discriminate
                  against anyone. The freedom of expression in Article 33 of the Constitution does not extend to
                  these, and Article 27 protects everyone's equal dignity;
                </li>
                <li>pretend to be SambaSports Youth Trust or suggest that we endorse you when we do not;</li>
                <li>copy, collect or "scrape" photos or personal details of people shown on the site.</li>
              </ul>

              <h2 id="content">4. Our Content and Intellectual Property</h2>
              <p>
                Unless stated otherwise, the text, photographs, logos, graphics and documents on this website,
                and its design, layout, look and appearance, belong to SambaSports Youth Trust or are used with permission. They are protected by the
                Copyright Act, 2001 (Cap. 130) and other intellectual property laws. Article 40 of the
                Constitution also protects intellectual property.
              </p>
              <ul>
                <li>You may view the content and share links to our pages for personal, non-commercial purposes.</li>
                <li>
                  You may not download, copy, edit, republish or sell our photos, logos or documents without
                  our written permission. That includes the Strategic Plan, which is offered for reading online
                  only.
                </li>
                <li>
                  Partner names, logos and other trademarks that are not ours belong to their owners, and we
                  acknowledge them as theirs. Showing them does not give you any right to use them.
                </li>
                <li>
                  Unauthorised use of our content or of any trademark on this website may lead to a claim for
                  damages and may also be a criminal offence.
                </li>
              </ul>
              <p>
                To ask permission to use our content, for example for media or research, please{" "}
                <a href="#contact">contact us</a>.
              </p>

              <h2 id="children">5. Photos of Children and Young People</h2>
              <p>
                Much of our work is with children and young people. Article 53 of the Constitution and the
                Children Act, 2022 make a child's best interests the first consideration in every matter that
                concerns them. We apply that principle to every photo we publish.
              </p>
              <ul>
                <li>
                  Photos on this site were taken at our public events and programs. We publish images of
                  children only with appropriate consent, which the Data Protection Act, 2019 requires from a
                  parent or guardian.
                </li>
                <li>
                  We do not publish children's home addresses, schools' private details, contact information or
                  other details that could put a child at risk.
                </li>
                <li>
                  If you, your child or someone in your care appears in a photo and you would like it removed,
                  email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and tell us which page and photo.
                  We will take it down promptly while we look into the request.
                </li>
              </ul>

              <h2 id="privacy">6. Privacy and Your Personal Data</h2>
              <p>
                Article 31 of the Constitution protects your right to privacy, including your right not to have
                information about your private affairs unnecessarily required or revealed. We handle personal
                data in line with the Data Protection Act, 2019 and its regulations. That means we collect only
                what we need, use it only for the reason we collected it, keep it accurate and secure, and do
                not keep it longer than necessary. Our <Link to="/privacy-policy">Privacy Policy</Link>, first
                published on our earlier website, also applies. Where it differs from these terms, these terms apply.
              </p>
              <p><strong>What we collect and why</strong></p>
              <ul>
                <li>
                  <strong>Messages you send us.</strong> The contact form on our Contact page opens a pre-filled
                  email in your own email app. The website itself does not store anything you type. If you send
                  the email, we receive your name, email address and message, and use them only to reply to you
                  and deal with your enquiry. The same applies if you email or phone us directly.
                </li>
                <li>
                  <strong>Requests to get involved.</strong> The forms on our{" "}
                  <Link to="/get-involved">Get Involved</Link> pages (to volunteer, mentor, partner, sponsor,
                  join a program, apply for an internship or donate equipment) work the same way: they open a
                  pre-filled email in your own email app, and the website stores nothing. If you send it, we
                  receive the details you entered and use them only to review your request and follow up with
                  you by email. A request for a child under 18 to join a program should come from, or with the
                  permission of, their parent or guardian.
                </li>
                <li>
                  <strong>Booking form.</strong> This form is not yet connected to any system. Nothing you type
                  into it is sent to us or stored.
                </li>
                <li>
                  <strong>Technical information.</strong> Like most websites, our hosting provider and the
                  services that deliver our fonts and icons (Google Fonts and the Cloudflare cdnjs service)
                  automatically receive basic technical details such as your IP address and browser type. They
                  need these to deliver the pages to you.
                </li>
                <li>
                  <strong>Videos and maps.</strong> Some pages show videos from our YouTube channel. A video
                  loads from YouTube (in its privacy-enhanced mode) only when you press play. The map on our
                  Contact page loads from Google Maps. When either loads, Google receives basic technical details
                  such as your IP address and may set its own cookies, under Google's privacy policy.
                </li>
                <li>
                  <strong>Usage statistics.</strong> If analytics is switched on, we use it to understand how the
                  site is used in general. See <a href="#cookies">section 8</a>.
                </li>
              </ul>
              <p><strong>Sharing and transfers</strong></p>
              <p>
                We do not sell, rent or trade your personal data. We share it only with service providers who
                help us run the website or communicate with you, or when the law requires it. Some of those
                providers may store data outside Kenya. When that happens, we rely on the safeguards the Data
                Protection Act, 2019 requires for transfers outside Kenya.
              </p>
              <p><strong>Security and retention</strong></p>
              <p>
                We take reasonable technical and organisational steps to protect personal data from loss,
                misuse or unauthorised access. If a breach puts your rights at risk, we will notify the Office
                of the Data Protection Commissioner, and you where required, as the Act requires. We keep
                enquiry emails only for as long as needed to deal with them and for any legal or reporting
                obligations, then delete them.
              </p>

              <h2 id="rights">7. Your Data Protection Rights</h2>
              <p>Under section 26 of the Data Protection Act, 2019 you have the right to:</p>
              <ul>
                <li>be informed of how your personal data is used;</li>
                <li>access the personal data we hold about you;</li>
                <li>object to the processing of all or part of your personal data;</li>
                <li>have false or misleading data about you corrected; and</li>
                <li>have false or misleading data about you deleted.</li>
              </ul>
              <p>
                Where we rely on your consent, you can withdraw it at any time. Withdrawing consent does not
                affect anything we did lawfully before you withdrew it. To use any of these rights, email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may need to confirm who you are
                before we act on the request.
              </p>
              <p>
                If you are unhappy with how we have handled your personal data, please tell us first so we can
                try to put it right. You also have the right to complain to the Office of the Data Protection
                Commissioner (ODPC) at{" "}
                <a href="https://www.odpc.go.ke" target="_blank" rel="noopener noreferrer">www.odpc.go.ke</a>.
              </p>

              <h2 id="cookies">8. Cookies and Analytics</h2>
              <p>
                We do not set advertising or tracking cookies ourselves. If we switch on Google Analytics, it uses cookies
                to count visits and see which pages are popular. YouTube and Google Maps may set their own
                cookies when you play a video or view the map (see <a href="#privacy">section 6</a>). That information is statistical: we use it only
                to improve the website and never to identify you personally. You can block or delete cookies in
                your browser settings, and the website will still work.
              </p>

              <h2 id="forms">9. Forms, Bookings and Donations</h2>
              <ul>
                <li>
                  <strong>No online payments.</strong> This website does not take or process payments, and never
                  asks for your card, bank or mobile-money PIN. If anyone claiming to be us asks for these,
                  please do not pay. Contact us using the details below to check.
                </li>
                <li>
                  <strong>Bookings.</strong> Our online booking form is not yet live. A booking for one of our
                  services is confirmed only when our team confirms it directly with you by phone or email.
                </li>
                <li>
                  <strong>Donations.</strong> You can support our work by bank transfer to our Equity Bank
                  account, in the name of SambaSports Youth Agenda Center. The full details are on our{" "}
                  <Link to="/donate">Donate</Link> page. The website shows these details but does not collect
                  or process any payment. Please check that the account name matches before you send money,
                  and contact us if anyone gives you different account details in our name.
                </li>
              </ul>

              <h2 id="links">10. Links to Other Websites</h2>
              <p>
                Our pages link to other websites, such as our social media pages and partners' sites. We provide
                these links for your convenience. A link does not mean that we endorse the website, and we are
                not responsible for its content or its privacy practices. Please read their own terms and
                policies.
              </p>

              <h2 id="liability">11. Accuracy, Availability and Liability</h2>
              <p>
                We work to keep the information on this website accurate and up to date, but it is provided for
                general information and use only. Programs, events and figures may change, and we may change or
                remove any content, or the website itself, at any time without notice. Neither we nor any third
                party give any warranty or guarantee about the accuracy, timeliness, performance, completeness
                or suitability of the information on this website for any particular purpose. It may contain
                inaccuracies or errors, and we cannot promise the site will always be available.
              </p>
              <p>
                You use any information on this website entirely at your own risk. It is your responsibility to
                make sure that any information or service available through it meets your own needs.
              </p>
              <p>
                To the extent the law allows, SambaSports Youth Trust is not liable for any inaccuracies or
                errors in the information, or for any loss arising from
                use of, or inability to use, this website or content on linked websites. Nothing in these terms
                limits any right you have under the Constitution of Kenya or that cannot lawfully be excluded.
              </p>

              <h2 id="changes">12. Changes to These Terms</h2>
              <p>
                We may update these terms from time to time, for example when the law changes or we add new
                features such as online bookings. If you keep using the website after a change, the updated terms apply.
              </p>

              <h2 id="law">13. Governing Law and Disputes</h2>
              <p>
                These terms are governed by the laws of Kenya. If a dispute arises, we will first try to settle
                it through discussion and, if needed, mediation, in the spirit of alternative dispute resolution
                promoted by Article 159 of the Constitution. Any dispute we cannot settle that way is subject to
                the jurisdiction of the courts of Kenya.
              </p>

              <h2 id="contact">14. Contact Us</h2>
              <p>Questions about these terms, your personal data, or a photo on the site:</p>
              <ul>
                <li><strong>Address:</strong> Kombani, Kwale County, Kenya</li>
                <li><strong>Postal address:</strong> P.O. Box 161-80403, Ukunda, Kwale</li>
                <li><strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
                <li><strong>Phone:</strong> <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a></li>
              </ul>
              <p className="mt-4">
                <Link to="/contact" className="btn btn-outline-danger py-2 px-4">
                  Contact Us
                  <div className="d-inline-flex btn-sm-square bg-danger text-white rounded-circle ms-2">
                    <i className="fa fa-arrow-right" />
                  </div>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Terms;
