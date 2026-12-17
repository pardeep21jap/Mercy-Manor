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

const abbotsfordCareItems = [
  {
    title: "In-Home Nursing Care in Abbotsford",
    text: "Coming home from Abbotsford Regional Hospital after surgery or an illness can feel overwhelming for the whole family. Mercy Manor brings registered and licensed nurses to your door. They provide wound and dressing care, post-surgery and rehabilitation support (including ostomy and catheter care), medication management, and help managing chronic conditions. Our nurses work with your family doctor, so your loved one can recover safely in their Abbotsford home.",
    to: "/nursing-care",
    linkText: "See our nursing care services",
  },
  {
    title: "Dementia and Alzheimer's Care in Abbotsford",
    text: "Caring for someone with memory loss is a full-time job, and Abbotsford families don't have to do it alone. Our specially trained dementia caregivers help seniors keep daily routines, take medications on time, eat well and stay active with low-stress activities. They also supervise for safety and help prevent falls. If you'd like a caregiver with dementia experience, just ask.",
    to: "/dementia-care",
    linkText: "See our dementia care services",
  },
  {
    title: "Mobile Foot Care in Abbotsford",
    text: <>We also provide <Link to="/senior-foot-care">mobile foot care in Abbotsford</Link>, delivered by a Registered Nurse with foot care certification in your home.</>,
  },
]

function Homecareabbotsford() {
  return (
    <div>
      <Helmet>
        <title>Home Care in Abbotsford, BC | Senior Care Services</title>
        <meta name="description" content="Trusted home care in Abbotsford, BC. Mercy Manor provides personalized senior care, dementia support, nursing and help around the home for your loved one." />

        <link rel="canonical" href="https://www.mercymanor.ca/home-care-abbotsford" />
      </Helmet>

      <Banner title="Trusted Home Care in Abbotsford, BC"
        subtitleba="Gentle, reliable in-home support that helps Abbotsford seniors stay independent, comfortable and connected — right where they belong."
        bannerImage={bannerImg} imageAlt="A Mercy Manor caregiver supporting an older adult at home" locationName="Abbotsford"
        heading="Professional Home Care Services for Seniors in Abbotsford" />
      <Abbotsfordarea />
      <Abbotsfordservices />
      <LocationCare items={abbotsfordCareItems} />
      <FaqAbbotsford />
      <Cta />
      <Schema />
      <PageSchema path="/home-care-abbotsford" city="Abbotsford" name="Home Care Services in Abbotsford, BC" breadcrumbName="Home Care Abbotsford"
        description="Personalized home care, senior care and nursing support for individuals and families in Abbotsford, British Columbia."
        serviceType={["Home Care", "Senior Care", "Nursing Care", "Dementia Care", "Companion Care", "Foot Care", "Clinical Counselling"]} />
    </div>
  )
}

export default Homecareabbotsford
