import React from 'react'
import { Helmet } from "react-helmet";
import Banner from '../Banner'
import bannerImg from "../../assets/mealprepbanner.webp";
import Mealprepcare from '../Mealprepcare';
import Benefitsmealprep from '../Benefitsmealprep';
import Cta from '../Cta';
import Faqmealprep from '../Faqmealprep';
import Mealprepincluded from '../Mealprepinclude';
import Explore from '../Explore';

function Mealprep() {
  return (
    <div>

      <Helmet>
        <title>Chef-Supervised Meal Preparation for Seniors | Mercy Manor</title>

        <meta
          name="description"
          content="Meal preparation for seniors, supervised by a professional chef. Mercy Manor brings fresh, balanced meals to loved ones at home in Surrey and the Fraser Valley."
        />


        <link rel="canonical" href="https://www.mercymanor.ca/mealprep" />

      </Helmet>

      <Banner title="Meal Preparation Services for Seniors"
        subtitleba="Nutritious, delicious meals for seniors — planned under the supervision of a professional chef and prepared to suit your loved one’s tastes and dietary needs."
        bannerImage={bannerImg} imageAlt="Senior meal preparation and nutrition support service" mealprepPage />

      <Mealprepcare />
      <Mealprepincluded />
      <Benefitsmealprep />
      <Faqmealprep />
      <Explore />
      <Cta />
    </div>
  )
}
export default Mealprep