import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import NotFound from "./NotFound";
import { INVOLVE_EMAIL, WAYS, getWay } from "../data/involvement";

// The site has no backend, so - like the Contact form - a request is sent by
// opening the visitor's own email app with everything filled in. The
// confirmation says plainly that the request reaches us once they press Send
// there; it never claims the website itself submitted anything.

const COMMON = [
  { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone number (optional)", type: "tel", autoComplete: "tel" },
  { name: "location", label: "Town or county", type: "text", required: true, placeholder: "For example: Ukunda, Kwale" },
];

function Field({ field, value, onChange, error }) {
  const id = `gi-${field.name}`;
  const req = field.required ? <span className="text-danger" aria-hidden="true"> *</span> : null;

  if (field.type === "checkboxes" || field.type === "radio") {
    const isCheck = field.type === "checkboxes";
    const current = isCheck ? value || [] : value || "";
    return (
      <fieldset className="gi-field gi-choices" aria-describedby={error ? `${id}-err` : undefined}>
        <legend className="gi-label">{field.label}{req}</legend>
        <div className="gi-choice-grid">
          {field.options.map((opt) => {
            const checked = isCheck ? current.includes(opt) : current === opt;
            return (
              <label key={opt} className={`gi-choice${checked ? " is-checked" : ""}`}>
                <input
                  type={isCheck ? "checkbox" : "radio"}
                  name={field.name}
                  value={opt}
                  checked={checked}
                  required={!isCheck && field.required}
                  onChange={() =>
                    onChange(field.name, isCheck ? (checked ? current.filter((o) => o !== opt) : [...current, opt]) : opt)
                  }
                />
                <span>{opt}</span>
              </label>
            );
          })}
        </div>
        {error && <p className="gi-error" id={`${id}-err`}>{error}</p>}
      </fieldset>
    );
  }

  return (
    <div className="gi-field">
      <label className="gi-label" htmlFor={id}>{field.label}{req}</label>
      {field.type === "select" ? (
        <select id={id} className="gi-input" value={value || ""} required={field.required} onChange={(e) => onChange(field.name, e.target.value)}>
          <option value="" disabled>Choose an option</option>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : field.type === "textarea" ? (
        <textarea id={id} className="gi-input" rows={4} value={value || ""} required={field.required} placeholder={field.placeholder} onChange={(e) => onChange(field.name, e.target.value)} />
      ) : (
        <input
          id={id}
          className="gi-input"
          type={field.type}
          value={value || ""}
          required={field.required}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete}
          onChange={(e) => onChange(field.name, e.target.value)}
        />
      )}
    </div>
  );
}

function buildEmail(way, values) {
  const lines = [`Request to get involved: ${way.title}`, ""];
  for (const f of [...COMMON, ...way.fields]) {
    const v = values[f.name];
    const text = Array.isArray(v) ? v.join(", ") : (v || "").trim();
    if (text) lines.push(`${f.label.replace(/ \(optional\)$/, "")}: ${text}`);
  }
  if ((values.message || "").trim()) lines.push("", "Message:", values.message.trim());
  const subject = `Get Involved: ${way.title} - ${values.name.trim()}`;
  return { subject, body: lines.join("\n") };
}

function GetInvolvedForm() {
  const { slug } = useParams();
  const way = getWay(slug);
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState(false);
  const doneRef = useRef(null);

  // Fresh form when moving between ways.
  useEffect(() => { setValues({}); setErrors({}); setSent(null); setCopied(false); }, [slug]);
  useEffect(() => { if (sent && doneRef.current) doneRef.current.focus(); }, [sent]);

  if (!way) return <NotFound />;

  const onChange = (name, v) => {
    setValues((prev) => ({ ...prev, [name]: v }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // Browsers can't enforce "at least one" on a checkbox group, so check here.
    const errs = {};
    for (const f of way.fields) {
      if (f.type === "checkboxes" && f.required && !(values[f.name] || []).length) errs[f.name] = "Please choose at least one option.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = document.querySelector(`[name="${Object.keys(errs)[0]}"]`);
      if (first) first.focus();
      return;
    }
    const mail = buildEmail(way, values);
    setSent({ ...mail, name: values.name.trim().split(/\s+/)[0], email: values.email.trim() });
    window.location.href = `mailto:${INVOLVE_EMAIL}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${INVOLVE_EMAIL}\nSubject: ${sent.subject}\n\n${sent.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const others = WAYS.filter((w) => w.slug !== way.slug);

  return (
    <div>
      <Seo
        title={`${way.title} | Get Involved`}
        description={`${way.summary} Send your request to SambaSports Youth Trust and our team will review it and follow up by email.`}
        path={`/get-involved/${way.slug}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Get Involved", path: "/get-involved" },
          { name: way.title, path: `/get-involved/${way.slug}` },
        ]}
      />
      {/* Page Header Start */}
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
          <h1 className="display-4 text-white animated slideInDown mb-4">{way.title}</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link className="text-white" to="/get-involved">Get Involved</Link></li>
              <li className="breadcrumb-item text-danger active" aria-current="page">{way.title}</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      <div className="container-xxl pb-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <span className="involve-card-icon mb-3" aria-hidden="true"><i className={`fas ${way.icon}`} /></span>
              <h2 className="h3 mb-3">{way.summary}</h2>
              <p>{way.intro}</p>
              <div className="gi-next">
                <h3 className="h6 text-uppercase mb-3">What happens next</h3>
                <ol className="mb-0">
                  <li>Your request opens in your email app, ready to send.</li>
                  <li>Once you send it, our team reviews your request.</li>
                  <li>We follow up with you by email.</li>
                </ol>
              </div>
              <div className="gi-others">
                <h3 className="h6 text-uppercase mb-2">Other ways to get involved</h3>
                <ul className="list-unstyled mb-0">
                  {others.map((o) => (
                    <li key={o.slug}><Link to={`/get-involved/${o.slug}`}><i className={`fas ${o.icon} me-2`} aria-hidden="true" />{o.title}</Link></li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-8">
              {sent ? (
                <div className="gi-done" tabIndex={-1} ref={doneRef} role="status">
                  <span className="gi-done-icon" aria-hidden="true"><i className="fas fa-paper-plane" /></span>
                  <h2 className="h3">Thank you, {sent.name}!</h2>
                  <p className="lead mb-3">Your request to get involved is ready in your email app.</p>
                  <p>
                    Please press <strong>Send</strong> in your email app to submit it. Once your request is
                    submitted, our team will review it and send a follow-up email to <strong>{sent.email}</strong>.
                  </p>
                  <details className="gi-fallback">
                    <summary>Email app didn't open?</summary>
                    <p className="mt-3 mb-2">
                      Copy your request and email it to <a href={`mailto:${INVOLVE_EMAIL}`}>{INVOLVE_EMAIL}</a>.
                    </p>
                    <label htmlFor="gi-copy-text" className="visually-hidden">Your request</label>
                    <textarea id="gi-copy-text" className="gi-input" rows={8} readOnly value={`Subject: ${sent.subject}\n\n${sent.body}`} />
                    <button type="button" className="gi-copy" onClick={copy}>
                      <i className={copied ? "fas fa-check me-2" : "far fa-copy me-2"} aria-hidden="true" />
                      {copied ? "Copied" : "Copy request"}
                    </button>
                  </details>
                  <div className="d-flex flex-wrap gap-3 mt-4">
                    <button type="button" className="gi-secondary" onClick={() => setSent(null)}>Edit my request</button>
                    <Link to="/get-involved" className="gi-secondary">See other ways to help</Link>
                  </div>
                </div>
              ) : (
                <form className="gi-form" onSubmit={onSubmit}>
                  <h2 className="h4 mb-1">Tell us about yourself</h2>
                  <p className="text-muted small mb-4">Fields marked <span className="text-danger">*</span> are required.</p>
                  <div className="gi-grid">
                    {COMMON.map((f) => <Field key={f.name} field={f} value={values[f.name]} onChange={onChange} />)}
                  </div>
                  <h2 className="h4 mt-4 mb-3">Your interest</h2>
                  {way.fields.map((f) => <Field key={f.name} field={f} value={values[f.name]} onChange={onChange} error={errors[f.name]} />)}
                  <Field
                    field={{ name: "message", label: "Anything else you'd like us to know?", type: "textarea" }}
                    value={values.message}
                    onChange={onChange}
                  />
                  <label className="gi-consent">
                    <input type="checkbox" required checked={!!values.consent} onChange={(e) => onChange("consent", e.target.checked)} />
                    <span>
                      I agree that SambaSports Youth Trust may use these details to respond to my request, as set out
                      in our <Link to="/terms">Terms &amp; Conditions</Link>.
                      {way.minorConsent && " If the young person joining is under 18, I am their parent or guardian, or I have their parent or guardian's permission."}
                      <span className="text-danger" aria-hidden="true"> *</span>
                    </span>
                  </label>
                  <button type="submit" className="gi-submit">
                    Submit Request <i className="fas fa-paper-plane ms-2" aria-hidden="true" />
                  </button>
                  <p className="gi-submit-note">
                    <i className="fas fa-info-circle me-1" aria-hidden="true" />
                    Submitting opens your email app with your request filled in, addressed to {INVOLVE_EMAIL}.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GetInvolvedForm;
