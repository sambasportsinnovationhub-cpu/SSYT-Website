import { useState } from "react";
import { BANK_DETAILS } from "../data/bankDetails";

// Donation bank details card, shown in every "support us" section.
// `compact` drops the intro line for use inside an existing CTA block.
function BankDetails({ compact = false, className = "" }) {
  const [copied, setCopied] = useState(null);

  const copy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied((c) => (c === label ? null : c)), 2000);
    } catch {
      // Clipboard unavailable (old browser / insecure context): the value is
      // still on screen and selectable, so there's nothing else to do.
    }
  };

  return (
    <div className={`bank-details text-start ${className}`}>
      <div className="bank-details-head">
        <span className="bank-details-icon" aria-hidden="true">
          <i className="fas fa-university" />
        </span>
        <div>
          <h3 className="bank-details-title">Donate by Bank Transfer</h3>
          {!compact && (
            <p className="bank-details-sub">Send your gift directly to our Equity Bank account.</p>
          )}
        </div>
      </div>
      <dl className="bank-details-list">
        {BANK_DETAILS.map(({ label, value, copy: canCopy, mono }) => (
          <div className="bank-details-row" key={label}>
            <dt>{label}</dt>
            <dd>
              <span className={mono ? "bank-details-mono" : undefined}>{value}</span>
              {canCopy && (
                <button
                  type="button"
                  className={`bank-details-copy${copied === label ? " is-copied" : ""}`}
                  onClick={() => copy(label, value)}
                  aria-label={`Copy ${label}`}
                >
                  <i className={copied === label ? "fas fa-check" : "far fa-copy"} aria-hidden="true" />
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <p className="bank-details-note" aria-live="polite">
        {copied ? `${copied} copied.` : "Please make sure the account name matches before you send."}
      </p>
    </div>
  );
}

export default BankDetails;
