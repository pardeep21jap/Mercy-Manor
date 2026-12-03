
import { Helmet } from "react-helmet";
import Banner from "../Banner";
import Ourstory from "../Ourstory";
import Mvv from "../MVV";
import Process from "../Process";
import Faq from "../Faq";
import Cta from "../Cta";
import bannerImg from "../../assets/companionbanner.png";
import WhatsAppWidget from "../WhatsAppWidget";

function AboutUs() {
  return (
    <>

      <Helmet>
        <title>About Mercy Manor Healthcare | Home Care in BC</title>

        <meta
          name="description"
          content="Mercy Manor Healthcare was founded by registered nurses to provide compassionate home and senior care in Surrey, Abbotsford, Chilliwack and Agassiz, BC."
        />


        <link rel="canonical" href="https://www.mercymanor.ca/about-us" />

      </Helmet>


      <Banner title="Caring for Your Family Like Our Own"
        subtitleba="We’re a local home care and nursing team on a simple mission: helping seniors across the Fraser Valley live with comfort, dignity and joy in the place they call home."
        bannerImage={bannerImg} imageAlt="Mercy Manor caregiver supporting an older adult during a home activity" aboutPage />
      <Ourstory />
      <Mvv />
      <Process />
      <Faq />
      <Cta />
      <WhatsAppWidget />
    </>
  )
}
export default AboutUs;