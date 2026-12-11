import React from 'react'
import { Helmet } from "react-helmet";
import Banner from '../Banner.jsx'
import bannerImg from "../../assets/nursingcbanner.png";
import Cta from '../Cta.jsx';
import Nursingcarep from '../Nursingcarep.jsx';
import Benefitsnursingcare from '../Benefitsnursingcare.jsx';
import Nursingcareincluded from '../Nursingcareincluded.jsx';
import Faqnursing from '../Faqnursing.jsx';
import Whynurse from '../Whynurse.jsx';
import Explore from '../Explore.jsx';

function NursingCare() {
  return (

    <>

      <Helmet>
        <title>Nursing Care at Home in Surrey &amp; the Fraser Valley | Mercy Manor</title>

        <meta
          name="description"
          content="Skilled nursing care at home in Surrey, Abbotsford, Chilliwack and Agassiz, BC. Wound care, medication management and post-surgery support from Mercy Manor."
        />

        <link rel="canonical" href="https://www.mercymanor.ca/nursing-care" />

      </Helmet>

      <Banner title="Nursing Care at Home"
        subtitleba="Professional nursing delivered with warmth — helping seniors recover, manage health conditions and stay well without leaving the comfort of home."
        bannerImage={bannerImg} alt="Senior nursing care services at home in Surrey Abbotsford Chilliwack British Columbia" nursingPage />
      <Nursingcarep />
      <Nursingcareincluded />
      <Whynurse />
      <Benefitsnursingcare />
      <Faqnursing />
      <Explore />
      <Cta />
    </>

  )
}

export default NursingCare
