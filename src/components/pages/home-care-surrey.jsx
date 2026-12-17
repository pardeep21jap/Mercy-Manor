import React from 'react'
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Banner from '../Banner'
import Abbotsfordarea from '../Abbotsfordarea'
import bannerImg from "../../assets/heroside.webp";
import Abbotsfordservices from '../Abbotsfordservices';
import LocationCare from '../LocationCare';
import FaqAbbotsford from '../FaqAbbotsford';
import Cta from '../Cta';
import Schema from '../Schema';
import PageSchema from '../PageSchema';

const surreyParagraphs = [
  'At Mercy Manor Home Care, we proudly deliver in-home care Surrey families can rely on, supporting seniors with compassionate and dependable support. Our goal is to help individuals maintain their independence while receiving the support they need in the comfort of their own homes.',
  'From companionship and personal care to assistance with daily routines, our caregivers focus on creating a safe, comfortable, and respectful environment. Every family’s situation is different, which is why our services are flexible and tailored to meet the unique needs of each client.',
]

const surreyFeatures = [
  {
    title: 'Local Surrey service',
    text: 'Caregivers who know Surrey and provide care with kindness and respect.',
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  {
    title: 'Care that fits each person',
    text: 'Care plans tailored to each client’s daily routine and preferences.',
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="m15.5 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Independence at home',
    text: 'Helping seniors stay active and independent with the assistance they need.',
    icon: (
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
    ),
  },
  {
    title: 'Meaningful companionship',
    text: 'Conversation, emotional support and dependable, consistent caregivers.',
    icon: (
      <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 0 1 12 6.1a5 5 0 0 1 7.5 6.5z" />
    ),
  },
]

const surreyFaqItems = [
  {
    question: 'What should families consider when choosing a home care provider in Surrey?',
    answer: 'Families should consider the senior\'s daily needs, caregiver qualifications, available services, communication, and the provider\'s approach to personalized care. Mercy Manor Healthcare offers professional home care and nursing care services tailored to individual requirements.'
  },
  {
    question: 'Can home care be arranged for seniors who need help with everyday routines?',
    answer: 'Yes, home care can provide assistance with agreed-upon daily activities, household tasks, meal preparation, and companionship. The level of support depends on the senior\'s abilities, preferences, and care requirements.'
  },
  {
    question: 'Does Mercy Manor Healthcare offer dementia support for families in Surrey?',
    answer: 'Yes, we provide dementia care services designed to support individuals living with dementia and Alzheimer\'s disease. Families can contact us to discuss routines, daily challenges, and appropriate support options at home.'
  },
  {
    question: 'How does Mercy Manor help seniors maintain good meal routines?',
    answer: 'Our meal preparation services for seniors are provided under the direct supervision of professional chef Mr. Simish Thomas, who holds a B.Sc. in Hotel Management and Catering Science and has over 15 years of experience in Malta and Canada. Meals are prepared according to individual preferences and agreed dietary requirements.'
  },
  {
    question: 'Can professional home care help reduce the pressure on family caregivers?',
    answer: 'Home care can provide additional support with daily responsibilities, allowing family caregivers to better balance their own commitments. Depending on the care arrangement, assistance may include companionship, homemaking, meal preparation, and other agreed-upon services.'
  },
  {
    question: 'What is included in professional nursing care at home?',
    answer: 'Our nurses provide wound care, post-surgery support, medication management, health monitoring and pain management, based on a personalized care plan for each client.'
  },
  {
    question: 'Can seniors receive help with household tasks without moving into a care facility?',
    answer: 'Yes, homemaking and other in-home support services can help seniors manage everyday tasks while remaining in their own homes. The appropriate arrangement depends on their needs, home environment, and available support.'
  },
  {
    question: 'How can seniors get assistance with outings and appointments?',
    answer: 'Client escort services may provide assistance with attending appointments and participating in community activities. The arrangements depend on mobility, safety considerations, and the type of support required.'
  },
  {
    question: 'How do I get started with Mercy Manor Healthcare in Surrey?',
    answer: 'Start by contacting our team and explaining the kind of help your family is looking for. We can discuss your requirements, available services, scheduling options, and the next steps for arranging professional home care.'
  },
  {
    question: 'How can I request information about home care costs in Surrey?',
    answer: 'Contact Mercy Manor Healthcare directly for information about service options and pricing. The cost may depend on the type of care, required hours, schedule, and individual support needs.'
  },
  {
    question: 'Which communities does Mercy Manor Healthcare serve?',
    answer: 'Mercy Manor Healthcare serves families in Surrey, Abbotsford, Chilliwack, and Agassiz, British Columbia. Contact us to confirm availability and discuss services for your specific location.'
  },
  {
    question: 'How can I contact Mercy Manor Healthcare?',
    answer: (
      <>
        Call <a href="tel:+16046131246">604-613-1246</a>, email <a href="mailto:info@mercymanor.ca">info@mercymanor.ca</a>, or visit <a href="https://www.mercymanor.ca/" target="_blank" rel="noreferrer">www.mercymanor.ca</a> to enquire about professional home care and nursing care services in Surrey.
      </>
    )
  }
]

const surreyCareItems = [
  {
    title: "Nursing Care at Home in Surrey",
    text: "Recovering at home after a stay at Surrey Memorial Hospital, or living with an ongoing health condition, often needs more than a helping hand. Mercy Manor's registered and licensed nurses provide skilled care in your Surrey home. That includes wound and dressing care, support after surgery, medication management, health monitoring, and pain and symptom management in coordination with your loved one's doctor. Every client starts with a nursing assessment and a personalized care plan.",
    to: "/nursing-care",
    linkText: "Learn more about our nursing care at home",
  },
  {
    title: "Dementia Care for Surrey Families",
    text: "When a parent is living with dementia or Alzheimer's, a familiar home and a steady routine can make each day calmer. Our trained dementia caregivers support Surrey seniors with structured routines, medication reminders, fall prevention, light exercise, and gentle activities like puzzles and reading. We also offer respite care, so family caregivers can rest for a few hours, overnight or for several days.",
    to: "/dementia-care",
    linkText: "Learn more about our dementia care",
  },
  {
    title: "Mobile Foot Care in Surrey",
    text: <>Need help with nails, corns or diabetic foot checks? Our nurses offer <Link to="/senior-foot-care">mobile foot care in Surrey</Link> at home.</>,
  },
  {
    title: "Areas We Serve in Surrey",
    text: "Our caregivers and nurses visit seniors in every part of Surrey, including Newton, Fleetwood, Guildford, Cloverdale, South Surrey, Whalley and City Centre. Wherever your loved one lives in Surrey, we match them with a caregiver who can reach them reliably, so visits start on time.",
  },
]

function HomeCareSurrey() {
  return (
    <>
      <Helmet>
        <title>24 Hour Home Care Services in Surrey, BC | Mercy Manor</title>
        <meta name="description" content="24 hour home care in Surrey, BC. Mercy Manor offers companionship, personal care, meal preparation and senior support so loved ones can live safely at home." />

        <link rel="canonical" href="https://www.mercymanor.ca/home-care-surrey" />
      </Helmet>

      <Banner title="24 Hour Home Care Services in Surrey, BC"
        subtitleba="Trusted caregivers providing personalized senior care Surrey BC families count on, plus dementia support and companionship."
        bannerImage={bannerImg} imageAlt="Professional Home Care services by Mercy Manor in Surrey, BC" locationName="Surrey"
        heading="24 Hour Home Care Services in Surrey, BC" />
      <Abbotsfordarea
        eyebrow="Home Care in Surrey, BC"
        title="Home Care Across Surrey, from Cloverdale to South Surrey"
        paragraphs={surreyParagraphs}
        features={surreyFeatures} />
      <Abbotsfordservices
        title="Personalized home care services in Surrey"
        lead="Senior home care Surrey families trust — from everyday help around the house to professional nursing support." />
      <LocationCare items={surreyCareItems} />
      <FaqAbbotsford
        title="Questions about home care in Surrey"
        faqItems={surreyFaqItems} />
      <Cta />
      <Schema />
      <PageSchema path="/home-care-surrey" city="Surrey" name="Home Care Services in Surrey, BC" breadcrumbName="Home Care Surrey"
        description="Personalized home care, senior care and nursing support for individuals and families in Surrey, British Columbia."
        serviceType={["Home Care", "Senior Care", "Nursing Care", "Dementia Care", "Companion Care", "Foot Care", "Clinical Counselling"]} />
    </>
  )
}

export default HomeCareSurrey
