import React from 'react'
import { Helmet } from "react-helmet";
import Banner from '../Banner'
import bannerImg from "../../assets/footcare.webp";
import Footcareimportance from '../Footcareimportance';
import Footcareincluded from '../Footcareincluded';
import Whyfootcare from '../Whyfootcare';
import Footcarebenefit from '../Footcarebenefit';
import Footcareadvantages from '../Footcareadvantages';
import Footcaresteps from '../Footcaresteps';
import Explore from '../Explore';
import Cta from '../Cta';

function FootCare() {
  return (
    <>
      <Helmet>
        <title>Mobile Foot Care for Seniors in BC | Mercy Manor Healthcare</title>
        <meta
          name="description"
          content="Gentle, professional mobile foot care brought to your home. Mercy Manor Healthcare serves Surrey, Abbotsford, Chilliwack and Agassiz. Book a visit today."
        />
        <link rel="canonical" href="https://www.mercymanor.ca/senior-foot-care" />
      </Helmet>

      <Banner
        title="Professional Foot Care Services for Seniors at Home"
        heading={<>Professional Foot Care Services for Seniors <em>at Home</em></>}
        subtitleba="Nail trimming, skin and circulation checks, and comfort care from trained nurses — helping your loved one stay comfortable, mobile and steady on their feet."
        bannerImage={bannerImg}
        imageAlt="Mercy Manor nurse providing foot care for a senior at home"
        footCarePage
      />
      <Footcareimportance />
      <Footcareincluded />
      <Whyfootcare />
      <Footcaresteps />
      <Footcarebenefit />
      <Footcareadvantages />
      <Explore />
      <Cta />
    </>
  )
}

export default FootCare
