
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
        <title>Senior Care Services in Surrey &amp; the Fraser Valley | Mercy Manor</title>

        <meta name="description" content="Senior care services in Surrey, Abbotsford, Chilliwack and Agassiz, BC: home care, nursing, dementia care, foot care, counselling and more." />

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
