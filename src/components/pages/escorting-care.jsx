import React from 'react'
import { Helmet } from "react-helmet";
import Banner from '../Banner'
import bannerImg from "../../assets/appointbanner.png";
import Escortingcare from '../Escortingcare';
import Cta from '../Cta';
import Escortingincluded from '../Escortingincluded';
import Benefitsescorting from '../Benefitsescorting';
import Faqescorting from '../Faqescorting';
import Whyescortingcare from '../Whyescortingcare';
import Explore from '../Explore';

function EscortingCare() {
  return (
    <>

      <Helmet>
        <title>Senior Escort &amp; Appointment Help in Surrey, BC | Mercy Manor</title>

        <meta
          name="description"
          content="Mercy Manor provides safe and reliable senior escort services in Surrey, BC. Assistance with appointments, outings, and daily errands for your loved ones."
        />


        <link rel="canonical" href="https://www.mercymanor.ca/escorting-care" />

      </Helmet>

      <Banner title="Senior Escort Services"
        subtitleba="Safe, caring accompaniment to appointments, errands and outings — we stay by your loved one’s side from the moment they leave home until they’re safely back."
        bannerImage={bannerImg} imageAlt="Mercy Manor caregiver accompanying an older adult to an appointment" escortPage />
      <Escortingcare />
      <Escortingincluded />
      <Whyescortingcare />
      <Benefitsescorting />
      <Faqescorting />
      <Explore />
      <Cta />
    </>
  )
}

export default EscortingCare
