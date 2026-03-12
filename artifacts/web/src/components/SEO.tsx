import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
}

export function SEO({ title, description, keywords, ogImage, canonical }: SEOProps) {
  const siteName = "Seattle Mobility Solutions";
  const fullTitle = `${title} | ${siteName}`;
  const defaultImage = "https://mobilityseattle.com/og-image.jpg";
  const defaultKeywords =
    "NEMT Seattle, wheelchair transport Federal Way, medical transportation Puget Sound, non-emergency ambulance, door-to-door medical transport";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords ?? defaultKeywords} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage ?? defaultImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@Seattlemobility" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage ?? defaultImage} />

      {/* Schema.org structured data */}
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "Seattle Mobility Solutions",
        "description": description,
        "url": "https://mobilityseattle.com",
        "telephone": "+14255985404",
        "email": "info@mobilityseattle.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Federal Way",
          "addressRegion": "WA",
          "addressCountry": "US"
        },
        "openingHours": "Mo-Su 00:00-24:00",
        "areaServed": "Puget Sound region"
      })}</script>
    </Helmet>
  );
}
