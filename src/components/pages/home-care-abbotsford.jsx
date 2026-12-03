import React from 'react'
import { Helmet } from "react-helmet";
import Banner from '../Banner'
import Abbotsfordarea from '../Abbotsfordarea'
import bannerImg from "../../assets/heroside.webp";
import Abbotsfordservices from '../Abbotsfordservices';
import FaqAbbotsford from '../FaqAbbotsford';
import Cta from '../Cta';
import Schema from '../Schema';
import PageSchema from '../PageSchema';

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
      <FaqAbbotsford />
      <Cta />
      <Schema />
      <PageSchema path="/home-care-abbotsford" city="Abbotsford" name="Home Care Services in Abbotsford, BC" breadcrumbName="Home Care Abbotsford"
        description="Personalized home care, senior care and nursing support for individuals and families in Abbotsford, British Columbia."
        serviceType={["Home Care", "Senior Care", "Nursing Care", "Dementia Care", "Companion Care"]} />
    </div>
  )
}

export default Homecareabbotsford
