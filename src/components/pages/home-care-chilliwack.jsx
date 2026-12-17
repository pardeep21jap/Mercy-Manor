import React from 'react'
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Banner from '../Banner'
import bannerImg from "../../assets/heroside.webp";
import Abbotsfordarea from '../Abbotsfordarea';
import ChilliwackMoreInfo from '../ChilliwackMoreInfo';
import Abbotsfordservices from '../Abbotsfordservices';
import LocationCare from '../LocationCare';
import FaqAbbotsford from '../FaqAbbotsford';
import Cta from '../Cta';
import Schema from '../Schema';
import ChilliwackSchema from '../ChilliwackSchema';

const chilliwackParagraphs = [
  'Mercy Manor Health Care provides compassionate home care services in Chilliwack, BC, helping seniors and adults remain safe, comfortable and independent in their own homes. Our private home care services are personalized to each client\'s needs, from companionship and personal care to dementia support, meal preparation, homemaking, nursing care, foot care, clinical counselling and assistance with daily activities.',
  'From home health care and elder care to community care and community services, we offer 24 hour senior care services so families across Chilliwack can count on support whenever it’s needed.',
]

const chilliwackCareItems = [
  {
    title: "Mobile Foot Care in Chilliwack",
    text: <>Our nurses bring <Link to="/senior-foot-care">mobile foot care in Chilliwack</Link> to seniors at home and in assisted living.</>,
  },
  {
    title: "Areas We Serve in Chilliwack",
    text: "Our caregivers visit seniors throughout Chilliwack, including Sardis, Vedder Crossing, Promontory, Yarrow, Greendale, Rosedale and downtown Chilliwack.",
  },
]

const chilliwackFaqItems = [
  {
    question: 'What home care services are available in Chilliwack?',
    answer: 'Every family has different needs, so the right support can look different from one person to another. Mercy Manor can help with everyday tasks such as personal care, companionship, meal preparation, light housekeeping, mobility assistance, and appointment support. We also provide specialized support for seniors who may need dementia care or additional help managing their daily routines at home, along with foot care and clinical counselling.'
  },
  {
    question: 'How does private home care in Chilliwack work?',
    answer: 'Private home care gives families more flexibility when arranging support for a loved one. We first take the time to understand what kind of help is needed, what the person\'s normal routine looks like, and what matters most to them. From there, we can discuss a care schedule and services that make sense for their situation. The goal is to provide helpful support without taking away the senior\'s sense of independence.'
  },
  {
    question: 'Do you provide senior home care in Chilliwack?',
    answer: 'Yes. We support seniors who want to continue living in the comfort and familiarity of their own homes. Some people may only need help with a few daily tasks, while others may benefit from more regular assistance. Our caregivers can provide practical help and companionship while treating each senior with patience, dignity, and respect.'
  },
  {
    question: 'Do you provide dementia care in Chilliwack?',
    answer: 'Yes. Caring for someone living with dementia can be challenging for the whole family, especially as their needs change over time. Our caregivers can provide support with daily routines, companionship, personal care, meals, and other activities while creating a calm and familiar environment. We also understand that consistency and patience are important when supporting someone with memory-related challenges.'
  },
  {
    question: 'Do you provide 24-hour home care?',
    answer: 'When a senior needs support throughout the day or night, having dependable care can make a significant difference for both the individual and their family. Mercy Manor can discuss extended, overnight, or ongoing care needs with families and determine what type of support is appropriate based on the person\'s situation and available care arrangements.'
  },
  {
    question: 'Can you help seniors after hospital discharge?',
    answer: 'Yes. Coming home after a hospital stay can be difficult, particularly when someone is still weak or has temporarily lost some of their independence. We can provide practical assistance with daily activities, meals, personal care, mobility, companionship, and settling back into a normal routine. Having someone available during this transition can also give family members greater peace of mind while their loved one recovers.'
  },
  {
    question: 'How can I arrange home care for my loved one?',
    answer: 'The easiest place to start is simply by talking with us about what is happening at home and what kind of help your loved one needs. You do not need to have everything figured out before contacting us. We can listen to your concerns, learn about your family member\'s daily routine and care needs, and discuss possible options with you. From there, we can work together to determine the next steps and create a care arrangement that feels right for your family.'
  },
]

function Homecarechilliwack() {
  return (
    <>
      <Helmet>
        <title>Senior Home Care in Chilliwack, BC | Mercy Manor</title>
        <meta name="description" content="Trusted home care in Chilliwack, BC. Mercy Manor offers companionship, personal care, meal preparation and senior support so loved ones can live safely at home." />

        <link rel="canonical" href="https://www.mercymanor.ca/home-care-chilliwack" />
      </Helmet>

      <Banner title="Home Care Services in Chilliwack, BC"
        subtitleba="Trusted caregivers providing personalized senior care Chilliwack families count on, plus dementia support and companionship."
        bannerImage={bannerImg} imageAlt="A Mercy Manor caregiver supporting an older adult at home in Chilliwack" locationName="Chilliwack"
        heading="Compassionate In-Home Care for Seniors in Chilliwack" />
      <Abbotsfordarea
        eyebrow="Home Care in Chilliwack, BC"
        title="Senior Home Care from Sardis to Rosedale"
        paragraphs={chilliwackParagraphs} />
      <ChilliwackMoreInfo />
      <Abbotsfordservices
        title="Personalized home care services in Chilliwack"
        lead="Senior home care Chilliwack families trust — from everyday help around the house to professional nursing support." />
      <LocationCare items={chilliwackCareItems} />
      <FaqAbbotsford
        title="Questions about home care in Chilliwack"
        faqItems={chilliwackFaqItems} />
      <Cta />
      <Schema />
      <ChilliwackSchema />
    </>
  )
}

export default Homecarechilliwack
