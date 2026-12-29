// JSON-LD (schema.org) building blocks shared by every page. <Seo> wraps
// whatever a page passes, plus its BreadcrumbList, into one @graph block.
//
// Only describe what the site really shows. No ratings, no made-up dates,
// no Event or VideoObject without the dates Google requires for them
// (see CLAUDE.md "Structured data").
import { SOCIAL_LINKS } from "../data/social";

export const SITE_URL = "https://www.sambasportsyouth.org";
export const SITE_NAME = "SambaSports Youth Trust";

// Stable node ids, so page schemas can point at the organization instead of
// repeating it ("publisher": { "@id": ORG_ID }).
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const absoluteUrl = (path) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

// NGO is the accurate schema.org type for a youth trust (not a commercial
// business). It still carries the address/phone fields search engines use for
// local results (map card, contact info).
export const ORGANIZATION = {
  "@type": "NGO",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: ["SambaSports", "SambaSports Youth Agenda"],
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo512.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/img/og-image.jpg`,
  description: "SambaSports Youth Trust is a youth-focused non-profit using Sports for Development (S4D) to empower, educate, and uplift communities in Kwale County, Kenya.",
  email: "info@sambasportsyouth.org",
  telephone: "+254793834390",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kombani",
    addressLocality: "Kwale",
    addressRegion: "Kwale County",
    addressCountry: "KE",
  },
  areaServed: { "@type": "AdministrativeArea", name: "Kwale County, Kenya" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "general enquiries",
    email: "info@sambasportsyouth.org",
    telephone: "+254793834390",
    url: `${SITE_URL}/contact`,
  },
  sameAs: SOCIAL_LINKS.map((s) => s.href),
};

// No SearchAction: the site has no search page, and Google only wants one
// when a working search exists.
export const WEBSITE = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

// crumbs: [{ name, path }], Home first. The last one is the current page, so
// its URL is left off, as Google's breadcrumb guidelines ask.
export function buildBreadcrumbs(crumbs) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(i < crumbs.length - 1 && c.path ? { item: absoluteUrl(c.path) } : {}),
    })),
  };
}

// One JSON-LD document from any number of nodes. Strips per-node @context,
// drops empty nodes, and escapes "<" so text can never close the <script>.
export function toJsonLd(nodes) {
  const graph = nodes.filter(Boolean).map(({ "@context": _ignored, ...rest }) => rest);
  if (!graph.length) return null;
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

// Compact reference to the organization for publisher/author fields on inner
// pages. Carries the same @id, so Google can join it to the full node on Home.
export const ORG_REF = {
  "@type": "NGO",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: ORGANIZATION.logo,
};
