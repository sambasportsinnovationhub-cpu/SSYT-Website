import { Helmet } from "react-helmet-async";

export const SITE_NAME = "SambaSports Youth Trust";
export const SITE_URL = "https://www.sambasportsyouth.org";
const DEFAULT_IMAGE = "/img/og-image.jpg";

// Per-page <head> tags: title, description, canonical URL, Open Graph/Twitter
// share tags, and (optionally) one JSON-LD structured-data block. Every
// routed page should render this once, near the top of its JSX.
function Seo({ title, description, path = "/", image = DEFAULT_IMAGE, structuredData, noindex = false }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Coloring the World of Young People`;
  const url = `${SITE_URL}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
}

export default Seo;
