
import { Helmet } from "react-helmet";
import Banner from '../Banner'
import Cta from '../Cta'
import bannerImg from "../../assets/aboutbanner.webp";
import Innerservices from '../Innerservices';
import Service from '../Service';

function Services() {
  return (
    <>
      <Helmet>
        <title>Home Care Services in Surrey, BC | Mercy Manor Home Care</title>

        <meta name="description" content="Home care and senior care services in Surrey, BC, including dementia care, companion care, nursing care and homemaking, tailored to your loved one." />

        <link rel="canonical" href="https://www.mercymanor.ca/services" />

      </Helmet>
      <Banner title="Home Care Services Designed for You"
        subtitleba="Compassionate Elderly Care at Home — from start to finish, Mercy Manor provides personal care services and caregiver services that meet your unique needs with care and precision."
        bannerImage={bannerImg} />
      <Innerservices />
      <Service />
      <Cta />
    </>
  )
}

export default Services;
