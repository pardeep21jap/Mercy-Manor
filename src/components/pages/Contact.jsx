
import { Helmet } from "react-helmet";
import bannerImg from "../../assets/contactbanner.webp";
import Banner from '../Banner.jsx'
import Contactpara from "../Contactpara";
import Cta from "../Cta";
import Contactinfo from "../Contactinfo";

function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Mercy Manor Home Care – We’re Here to Help</title>

        <meta
          name="description"
          content="Contact Mercy Manor Home Care for a free consultation. Ask questions or schedule home care in Surrey, Abbotsford, Chilliwack and Agassiz, BC."
        />

        <link rel="canonical" href="https://www.mercymanor.ca/contact" />

      </Helmet>
      <Banner title="Contact Mercy Manor Home Care"
        subtitleba="Connect with our team for a senior care consultation, guidance, questions, or medical assistance."
        bannerImage={bannerImg} alt="Contact our home care team for professional senior care support" />
      <Contactpara />
      <Contactinfo />
      <Cta />
    </>

  )
}
export default Contact