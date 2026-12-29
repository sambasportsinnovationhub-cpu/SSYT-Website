import { partnerLogo, partnerMono } from "../data/partners";

// A partner's logo, or a monogram badge when no logo is on file.
function PartnerBadge({ partner, eager = false }) {
  const logo = partnerLogo(partner);
  if (logo) {
    return (
      <img
        className="partner-logo-img"
        src={logo.src}
        width={logo.w}
        height={logo.h}
        alt={`${partner.name} logo`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }
  const mono = partnerMono(partner);
  return (
    <span className={`partner-badge partner-badge-${Math.min(mono.length, 6)}`} aria-hidden="true">
      {mono}
    </span>
  );
}

export default PartnerBadge;
