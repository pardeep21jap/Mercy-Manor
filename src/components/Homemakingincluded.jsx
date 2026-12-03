import React from 'react'
import "./Dementiaincluded.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBasketShopping, faBroom, faSoap, faTrashCan } from "@fortawesome/free-solid-svg-icons";


function Homemakingincluded() {
  return (
    <div>
      <section id='service-included'>
        <div className="container">
          <div className="outer-service-included">
            <div className="inner-service-included">
              <h2 className='all-heading cen-heading'>Our Senior Homemaking Services Include</h2>

              <div className="row main-services own-dementiaincluded">

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faBroom} className="service-included-icon-svg" />
                  </div>

                  <div className="ser-text innerpage texted noborder">


                    <h3>Light Housekeeping</h3>
                    <p className='allp serp'>Our housekeeping for seniors keeps living spaces clean and comfortable by handling light housekeeping tasks such as dusting, sweeping, mopping, and general tidying. This ensures a pleasant and safe home environment.</p>

                  </div>


                </div>

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faSoap} className="service-included-icon-svg" />
                  </div>

                  <div className="ser-text innerpage texted noborder">


                    <h3>Laundry & Linen Care</h3>
                    <p className='allp serp' >At Mercy Manor, We take care of washing, drying and putting away laundry, as well as changing bed linens regularly. This keeps clothing and bedding fresh, clean, and ready for daily use.</p>

                  </div>


                </div>

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faTrashCan} className="service-included-icon-svg" />
                  </div>

                  <div className="ser-text innerpage texted noborder">

                    <h3>Trash & Recycling Removal</h3>
                    <p className='allp serp'>Caregivers assist with taking out trash and recycling on schedule, helping maintain cleanliness and preventing odors or clutter from building up.
                    </p>

                  </div>


                </div>

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faBasketShopping} className="service-included-icon-svg" />
                  </div>


                  <div className="ser-text innerpage texted noborder">

                    <h3>Grocery Shopping & Errands</h3>
                    <p className='allp serp'>Our team can handle grocery shopping, picking up prescriptions, and running essential errands. This ensures clients always have what they need without the stress of leaving home.</p>

                  </div>


                </div>


              </div>



            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Homemakingincluded
