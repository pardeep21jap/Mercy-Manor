
import { Helmet } from "react-helmet";
import Banner from '../Banner'
import bannerImg from "../../assets/dementiabanner.png";
import Dementiacare from '../Dementiacare';
import Dementiaincluded from '../Dementiaincluded';
import Benefitsdementia from '../Benefitsdementia';
import Whydementiacare from "../Whydementiacare";
import Faqdementia from '../Faqdementia';
import Gmap from '../Gmap';
import Explore from '../Explore';
import Cta from '../Cta';


function DementiaCare() {
  return (

    <>

      <Helmet>
        <title>Dementia Care at Home in Surrey &amp; the Fraser Valley | Mercy Manor</title>

        <meta
          name="description"
          content="Compassionate dementia care at home in Surrey, Abbotsford, Chilliwack and Agassiz, BC. Safe, familiar routines tailored to your loved one. Contact Mercy Manor."
        />


        <link rel="canonical" href="https://www.mercymanor.ca/dementia-care" />

      </Helmet>

      <Banner title="Dementia Care at Home"
        subtitleba="Gentle, familiar support for loved ones living with Alzheimer's and dementia — helping them feel safe, calm and connected in the home they know best."
        bannerImage={bannerImg} imageAlt="A caregiver supporting an older adult during a dementia-friendly activity at home" dementiaPage />
      <Dementiacare />
      <Dementiaincluded />

      <Whydementiacare />
      <Benefitsdementia />
      <Gmap />
      <Faqdementia />
      <Explore />
      <Cta />
    </>

  )
}

export default DementiaCare
