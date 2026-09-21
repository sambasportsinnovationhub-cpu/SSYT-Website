import { Helmet } from "react-helmet-async";

const GA_MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID;

// Loads gtag.js and initializes GA4 with automatic page_view tracking
// turned off — src/lib/analytics.js's pageview(), called from Layout.jsx on
// every route change, is the single source of page-view events instead.
// No-ops entirely (renders nothing) until REACT_APP_GA_MEASUREMENT_ID is set.
function Analytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <Helmet>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
      <script>{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){window.dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
      `}</script>
    </Helmet>
  );
}

export default Analytics;
