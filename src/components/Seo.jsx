import { Helmet } from "react-helmet-async";
import { SITE_NAME, SITE_URL, buildBreadcrumbs, toJsonLd } from "../lib/structuredData";

export { SITE_NAME, SITE_URL };
const DEFAULT_IMAGE = "/img/og-image.jpg";

// Per-page <head> tags: title, description, canonical URL, Open Graph/Twitter
// share tags, and one JSON-LD @graph block. Every routed page should render
// this once, near the top of its JSX.
//
// structuredData: a schema.org node or an array of them (see
// src/lib/structuredData.js). Every inner page also gets a BreadcrumbList:
// "Home > title" by default, or pass `breadcrumbs` ([{ name, path }], Home
// first, current page last) when the page's visible trail is deeper.
// noindex pages get no JSON-LD at all.
function Seo({ title, description, path = "/", image = DEFAULT_IMAGE, imageWidth = 1200, imageHeight = 630, type = "website", structuredData, breadcrumbs, noindex = false }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Coloring the World of Young People`;
  const url = `${SITE_URL}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  const trail = breadcrumbs || (path !== "/" && title ? [{ name: "Home", path: "/" }, { name: title, path }] : null);
  const jsonLd = noindex ? null : toJsonLd([
    ...(Array.isArray(structuredData) ? structuredData : [structuredData]),
    trail && trail.length >= 2 ? buildBreadcrumbs(trail) : null,
  ]);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content={String(imageWidth)} />
      <meta property="og:image:height" content={String(imageHeight)} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && <script type="application/ld+json">{jsonLd}</script>}
    </Helmet>
  );
}

export default Seo;
