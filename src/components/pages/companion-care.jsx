import React from 'react'
import { Helmet } from "react-helmet";
import Banner from '../Banner'
import bannerImg from "../../assets/companionbanner.png";
import Companioncare from '../Companioncare';
import Benefitscompanion from '../Benefitscompanion';
import Companionincluded from '../Companionincluded';
import Cta from '../Cta';
import Faqcompanion from '../Faqcompanion';
import Gmap from '../Gmap';
import Whycompanion from '../Whycompanion';
import Explore from '../Explore';

function CompanionCare() {
  return (
    <>

      <Helmet>
        <title>Companion Care for Seniors in Surrey &amp; the Fraser Valley | Mercy Manor</title>

        <meta
          name="description"
          content="Friendly companion care for seniors in Surrey, Abbotsford, Chilliwack and Agassiz, BC. Conversation, social time and everyday support for your loved one."
        />


        <link rel="canonical" href="https://www.mercymanor.ca/companion-care" />

      </Helmet>

      <Banner title="Companion Care for Seniors at Home"
        subtitleba="Warm conversation, shared hobbies and a helping hand on everyday outings — companionship that brightens your loved one's day and eases loneliness at home."
        bannerImage={bannerImg} imageAlt="Mercy Manor caregivers offering personalized companion support at home" companionPage />
      <Companioncare />
      <Companionincluded />
      <Whycompanion />
      <Benefitscompanion />
      <Gmap />
      <Faqcompanion />
      <Explore />
      <Cta />
    </>
  )
}

export default CompanionCare
