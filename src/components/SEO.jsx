import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, canonical, schema }) {
  const fullTitle = title
    ? `${title} | Abuja Service Hub`
    : "Abuja Service Hub — Find Trusted Services in Abuja";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      {canonical && <link rel="canonical" href={canonical} />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Abuja Service Hub" />
      {canonical && <meta property="og:url" content={canonical} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="geo.region" content="NG-FC" />
      <meta name="geo.placename" content="Abuja" />

      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}
