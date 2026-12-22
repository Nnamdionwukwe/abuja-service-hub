import { Helmet } from "react-helmet-async";

const SITE_URL = "https://abuja-service-hub.vercel.app";
const DEFAULT_TITLE = "Abuja Service Hub — Find Trusted Services in Abuja";
const DEFAULT_DESC =
  "Find trusted housing, solar, cleaning, logistics, education, healthcare and security services in Abuja. Compare providers by area: Apo, Lugbe, Lokogoma, Wuse, Kubwa and more.";
const DEFAULT_IMAGE = `${SITE_URL}/abujaserviceslogo.JPG`;

export default function SEO({
  title,
  description = DEFAULT_DESC,
  canonical,
  schema,
  image = DEFAULT_IMAGE,
  type = "website",
}) {
  const fullTitle = title ? `${title} | Abuja Service Hub` : DEFAULT_TITLE;
  const fullCanonical = canonical
    ? canonical.startsWith("http")
      ? canonical
      : `${SITE_URL}${canonical}`
    : SITE_URL;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />

      {/* Crawling & AI Extraction Directives */}
      <meta
        name="robots"
        content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
      />
      <meta name="googlebot" content="index, follow" />

      {/* Local SEO / Geo */}
      <meta name="geo.region" content="NG-FC" />
      <meta name="geo.placename" content="Abuja, FCT, Nigeria" />
      <meta name="geo.position" content="9.0765;7.3986" />
      <meta name="ICBM" content="9.0765, 7.3986" />
      <meta name="author" content="Abuja Service Hub" />

      {/* Open Graph */}
      <meta property="og:locale" content="en_NG" />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Abuja Service Hub" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:image" content={image} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data */}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}
