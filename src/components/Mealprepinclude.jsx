import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardList } from "@fortawesome/free-solid-svg-icons";
import { faBowlFood } from "@fortawesome/free-solid-svg-icons";
import { faHeartPulse } from "@fortawesome/free-solid-svg-icons";
import { faBoxesStacked } from "@fortawesome/free-solid-svg-icons";
import './Mealprepinclude.css'

function Mealprepinclude() {
  return (
    <div>
      <section id='service-included'>
        <div className="container">
          <div className="outer-service-included">
            <div className="inner-service-included">
              <h2 className='all-heading cen-heading'>Our Senior Meal Preparation Services Include</h2>

              <div className="row main-services own-dementiaincluded">

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser mealprep-inclusion-card">
                  <div className="mealprep-inclusion-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faClipboardList} className="" />
                  </div>

                  <div className="ser-text innerpage texted noborder">


                    <h3>Meal Planning </h3>
                    <p className='allp serp'>Our meal planning for seniors covers nutritious and balanced meals based on individual dietary needs, preferences, and medical requirements. Thoughtful meal planning ensures clients enjoy variety and maintain a healthy diet.</p>

                  </div>


                </div>

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser mealprep-inclusion-card">
                  <div className="mealprep-inclusion-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faBowlFood} className="" />
                  </div>

                  <div className="ser-text innerpage texted noborder">


                    <h3>Cooking and Meal Preparation</h3>
                    <p className='allp serp' >At Mercy Manor, our senior food preparation team handles breakfast, lunch, dinner, and snacks using fresh, wholesome ingredients, with meal preparation carried out under the supervision of a professional chef. Meals are cooked safely, ensuring taste, nutrition, and proper portion sizes.</p>

                  </div>


                </div>

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser mealprep-inclusion-card">
                  <div className="mealprep-inclusion-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faHeartPulse} className="" />
                  </div>

                  <div className="ser-text innerpage texted noborder">

                    <h3>Special Diet Accommodation</h3>
                    <p className='allp serp'>We cater to specific dietary needs such as diabetic-friendly, low-sodium, soft foods, or allergy-sensitive meals. This helps clients maintain their health without sacrificing flavor or variety.
                    </p>

                  </div>


                </div>

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser mealprep-inclusion-card">
                  <div className="mealprep-inclusion-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faBoxesStacked} className="" />
                  </div>


                  <div className="ser-text innerpage texted noborder">

                    <h3>Portioning and Storage</h3>
                    <p className='allp serp'>Leftovers are safely stored and properly labeled, so clients have easy access to meals later, reducing food waste and maintaining freshness.</p>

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

export default Mealprepinclude
