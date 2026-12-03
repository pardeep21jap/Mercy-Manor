import Banner from "../Banner";
import bannerImg from "../../assets/bookingbanner.webp";
import Slotpara from "../Slotpara";
import Slotform from "../Slotform";

import Cta from "../Cta";
import { Helmet } from "react-helmet";

function Booking() {
  return (
    <>

      <Helmet>
        <title>Book Home Care Services in Surrey, BC | Mercy Manor</title>

        <meta
          name="description"
          content="Book home care with Mercy Manor in Surrey, BC. Schedule senior care or request a consultation for nursing, companion, meal prep or dementia care."
        />

        <link rel="canonical" href="https://www.mercymanor.ca/booking" />


      </Helmet>

      <div className="booking-banner-wrapper">
        <Banner title="Book Your Home Care Appointment"
          subtitleba="Arrange professional in-home caregiving services designed to help seniors live comfortably and independently."
          bannerImage={bannerImg} alt="Book professional in-home senior care services with Mercy Manor" />
      </div>

      <Slotpara />
      <Slotform />
    </>

  )
}
export default Booking;
