import React from 'react'
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Banner from '../Banner'
import bannerImg from "../../assets/heroside.webp";
import Abbotsfordarea from '../Abbotsfordarea';
import Abbotsfordservices from '../Abbotsfordservices';
import LocationCare from '../LocationCare';
import FaqAbbotsford from '../FaqAbbotsford';
import { faqItems as agassizFaqItems } from '../FaqAgassiz';
import Cta from '../Cta';
import Schema from '../Schema';
import PageSchema from '../PageSchema';

const agassizParagraphs = [
  'Mercy Manor Health Care provides compassionate home care and senior care services in Agassiz, BC, helping older adults live safely, comfortably, and independently at home.',
  'Our private home care services for seniors are personalized to each individual\'s needs and may include companion care, personal care, dementia care, nursing care, foot care, clinical counselling, meal preparation, homemaking, and assistance with daily activities.',
]

const agassizCareItems = [
  {
    title: "Nursing Care at Home in Agassiz",
    text: "In a smaller community like Agassiz, getting skilled care without travelling can make a real difference. Mercy Manor's registered and licensed nurses come to your home. They provide wound care, recovery support after a hospital stay, medication management, health monitoring, and comfort-focused palliative support. Each client receives a full nursing assessment and a care plan built around their needs.",
    to: "/nursing-care",
    linkText: "Learn more about nursing care",
  },
  {
    title: "Dementia Care in Agassiz and Nearby Communities",
    text: "For seniors living with dementia, staying in a familiar Agassiz home among their own memories and routines can ease confusion and stress. Our trained caregivers provide patient, one-on-one support: steady daily routines, medication reminders, safe supervision, light exercise and meaningful activities. Respite care gives family members time to rest and recharge.",
    to: "/dementia-care",
    linkText: "Learn more about dementia care",
  },
  {
    title: "Mobile Foot Care in Agassiz",
    text: <>Clients in Agassiz and Harrison can book <Link to="/senior-foot-care">mobile foot care in Agassiz</Link> without travelling to a clinic.</>,
  },
  {
    title: "Areas We Serve",
    text: "We provide home care in Agassiz, Harrison Hot Springs, Harrison Mills and the surrounding District of Kent.",
  },
]

const agassizFeatures = [
  {
    title: 'Community-focused care',
    text: 'Dedicated in-home care for seniors and families in the Agassiz area.',
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  {
    title: 'One-on-one attention',
    text: 'Focused support tailored to each individual’s needs.',
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="m15.5 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Comfortable at home',
    text: 'Help with everyday tasks so seniors can stay in a familiar environment.',
    icon: (
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
    ),
  },
  {
    title: 'Support for families',
    text: 'Patient, respectful care that makes daily life easier for clients and loved ones.',
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8" />
        <path d="M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
      </>
    ),
  },
]

function Homecareagassiz() {
  return (
    <div>
      <Helmet>
        <title>Home Care Services in Agassiz, BC | Mercy Manor Healthcare</title>
        <meta
          name="description"
          content="Home care in Agassiz, BC. Mercy Manor provides in-home care, companion care, dementia care, meal preparation, homemaking and nursing support."
        />

        <link rel="canonical" href="https://www.mercymanor.ca/home-care-agassiz" />
      </Helmet>

      <Banner title="Home Care & Senior Care Services in Agassiz, BC"
        subtitleba="Trusted caregivers providing personalized senior care Agassiz families count on, plus dementia support and companionship."
        bannerImage={bannerImg} imageAlt="A Mercy Manor caregiver supporting an older adult at home in Agassiz" locationName="Agassiz"
        heading="Home Care & Senior Care Services in Agassiz, BC" />
      <Abbotsfordarea
        eyebrow="Home Care in Agassiz, BC"
        title="Local Home Care for Agassiz and Harrison Families"
        paragraphs={agassizParagraphs}
        features={agassizFeatures} />
      <Abbotsfordservices
        title="Personalized home care services in Agassiz"
        lead="Senior home care Agassiz families trust — from everyday help around the house to professional nursing support." />
      <LocationCare items={agassizCareItems} />
      <FaqAbbotsford
        title="Questions about home care in Agassiz"
        faqItems={agassizFaqItems} />
      <Cta />
      <Schema />
      <PageSchema path="/home-care-agassiz" city="Agassiz" name="Home Care Services in Agassiz, BC" breadcrumbName="Home Care Agassiz"
        description="Personalized home care, senior care and nursing support for individuals and families in Agassiz, British Columbia."
        serviceType={["Home Care", "Senior Care", "Nursing Care", "Dementia Care", "Companion Care", "Foot Care", "Clinical Counselling"]} />
    </div>
  )
}

export default Homecareagassiz
