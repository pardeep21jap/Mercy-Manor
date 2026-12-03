import React from 'react';
import { Helmet } from "react-helmet";

// Service + breadcrumb structured data for a single page.
// Links to the business defined in Schema.jsx via its @id.
const PageSchema = ({ path, name, description, serviceType = [], city, breadcrumbName }) => {
  const url = `https://www.mercymanor.ca${path}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        "name": name,
        "description": description,
        "url": url,
        "provider": { "@id": "https://www.mercymanor.ca/#organization" },
        "areaServed": city
          ? { "@type": "City", "name": city }
          : ["Surrey", "Abbotsford", "Chilliwack", "Agassiz"].map((c) => ({ "@type": "City", "name": c })),
        "serviceType": serviceType,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mercymanor.ca/" },
          { "@type": "ListItem", "position": 2, "name": breadcrumbName || name, "item": url },
        ],
      },
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

export default PageSchema;
