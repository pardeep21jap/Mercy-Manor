import React from 'react';
import { Helmet } from 'react-helmet';

const Schema = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    "name": "Mercy Manor Health Care",
    "logo": "https://www.mercymanor.ca/Logo.webp",
    "image": "https://www.mercymanor.ca/Logo.webp",
    "@id": "https://www.mercymanor.ca/#organization",
    "url": "https://www.mercymanor.ca/",
    "description": "Mercy Manor Health Care provides compassionate senior home care services including companion care, dementia care, meal preparation, homemaking, nursing care, foot care, clinical counselling, escorting client service support across British Columbia.",
    "telephone": "+1-604-613-1246",
    "email": "info@mercymanor.ca",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chilliwack",
      "addressRegion": "BC",
      "addressCountry": "CA"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61589532728856",
      "https://www.instagram.com/mercymanorhomecarebc/"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Senior Care Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Companionship Care"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Dementia Care"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Meal Preparation"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Light Housekeeping"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Personal Care Assistance"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Nursing Care"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Foot Care"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Clinical Counselling"
          }
        }
      ]
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default Schema;