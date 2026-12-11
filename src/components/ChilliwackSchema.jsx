import React from 'react';
import { Helmet } from "react-helmet";

const ChilliwackSchema = () => {

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.mercymanor.ca/#organization",
        "name": "Mercy Manor Health Care Limited",
        "url": "https://www.mercymanor.ca/",
        "telephone": "+1-604-613-1246",
        "email": "info@mercymanor.ca",
        "areaServed": [
          {
            "@type": "City",
            "name": "Chilliwack"
          },
          {
            "@type": "City",
            "name": "Surrey"
          },
          {
            "@type": "City",
            "name": "Abbotsford"
          },
          {
            "@type": "City",
            "name": "Agassiz"
          }
        ]
      },

      {
        "@type": "Service",
        "@id": "https://www.mercymanor.ca/home-care-chilliwack#service",
        "name": "Home Care Services in Chilliwack, BC",
        "description": "Personalized home care and senior care services for individuals and families in Chilliwack, British Columbia.",
        "provider": {
          "@id": "https://www.mercymanor.ca/#organization"
        },
        "areaServed": {
          "@type": "City",
          "name": "Chilliwack"
        },
        "serviceType": [
          "Home Care",
          "Senior Care",
          "Private Home Care",
          "Elder Care",
          "Dementia Care",
          "Foot Care",
          "Clinical Counselling"
        ]
      },

      {
        "@type": "BreadcrumbList",
        "@id": "https://www.mercymanor.ca/home-care-chilliwack#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.mercymanor.ca/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Home Care Chilliwack",
            "item": "https://www.mercymanor.ca/home-care-chilliwack"
          }
        ]
      },

      {
        "@type": "FAQPage",
        "@id": "https://www.mercymanor.ca/home-care-chilliwack#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What home care services are available in Chilliwack?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Every family has different needs, so the right support can look different from one person to another. Mercy Manor can help with everyday tasks such as personal care, companionship, meal preparation, light housekeeping, mobility assistance, and appointment support. We also provide specialized support for seniors who may need dementia care, along with foot care and clinical counselling."
            }
          },
          {
            "@type": "Question",
            "name": "How does private home care in Chilliwack work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Private home care gives families more flexibility when arranging support for a loved one. We first take the time to understand what kind of help is needed, what the person's normal routine looks like, and what matters most to them."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide senior home care in Chilliwack?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We support seniors who want to continue living in the comfort and familiarity of their own homes. Our caregivers can provide practical help and companionship while treating each senior with patience, dignity, and respect."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide dementia care in Chilliwack?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Our caregivers can provide support with daily routines, companionship, personal care, meals, and other activities while creating a calm and familiar environment."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide 24-hour home care?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "When a senior needs support throughout the day or night, Mercy Manor can discuss extended, overnight, or ongoing care needs with families and determine what type of support is appropriate."
            }
          },
          {
            "@type": "Question",
            "name": "Can you help seniors after hospital discharge?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Mercy Manor can provide practical assistance with daily activities, meals, personal care, mobility, companionship, and settling back into a normal routine after a hospital stay."
            }
          },
          {
            "@type": "Question",
            "name": "How can I arrange home care for my loved one?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The easiest place to start is by talking with us about what is happening at home and what kind of help your loved one needs. We can learn about your family member's daily routine and care needs and discuss possible options with you."
            }
          }
        ]
      }
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

export default ChilliwackSchema;
