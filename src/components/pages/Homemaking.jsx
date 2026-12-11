import React from 'react'
import { Helmet } from "react-helmet";
import Banner from '../Banner.jsx'
import bannerImg from "../../assets/homebanner.webp";
import Cta from '../Cta.jsx';
import Homemakingcare from '../Homemakingcare.jsx';
import Homemakingincluded from '../Homemakingincluded.jsx';
import Benefitshomemaking from '../Benefitshomemaking.jsx';
import Faqhomemaking from '../Faqhomemaking.jsx';
import Dailychores from '../Dailychores.jsx';
import Whyhomecare from '../Whyhomecare.jsx';
import Explore from '../Explore.jsx';

function Homemaking() {
  return (
    <>

      <Helmet>
        <title>Homemaking Services for Seniors in Surrey &amp; the Fraser Valley | Mercy Manor</title>

        <meta
          name="description"
          content="Homemaking services for seniors in Surrey, Abbotsford, Chilliwack and Agassiz, BC. Help with cleaning, laundry and daily tasks from Mercy Manor."
        />


        <link rel="canonical" href="https://www.mercymanor.ca/homemaking" />

      </Helmet>

      <Banner title="Homemaking Services for Seniors"
        subtitleba="Help with the household tasks that get harder with age — so your loved one can enjoy a clean, safe and welcoming home every day."
        bannerImage={bannerImg} alt="Senior homemaking and housekeeping services in Surrey Abbotsford Chilliwack BC" homemakingPage />
      <Homemakingcare />
      <Homemakingincluded />
      <Dailychores />
      <Whyhomecare />
      <Benefitshomemaking />
      <Faqhomemaking />
      <Explore />
      <Cta />
    </>
  )
}

export default Homemaking
