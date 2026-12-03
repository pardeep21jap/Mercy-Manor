import React from 'react'
import "./Dementiaincluded.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faPersonWalking, faShieldHalved } from "@fortawesome/free-solid-svg-icons";

function Escortingincluded() {
  return (
    <div>
      <section id='service-included'>
        <div className="container">
          <div className="outer-service-included">
            <div className="inner-service-included">
              <h2 className='all-heading cen-heading'>Our Elderly Escort Services Include</h2>

              <div className="row main-services own-dementiaincluded">



                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faCalendarCheck} className="service-included-icon-svg" />
                  </div>

                  <div className="ser-text innerpage texted noborder">


                    <h3>Appointment Support</h3>
                    <p className='allp serp' >At Mercy Manor, our senior appointment assistance ensures that clients arrive on time and remain comfortable throughout their visits. Caregivers assist with check-ins, help manage paperwork, and provide guidance navigating medical offices or other facilities as needed.</p>

                  </div>


                </div>

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faPersonWalking} className="service-included-icon-svg" />
                  </div>

                  <div className="ser-text innerpage texted noborder">

                    <h3>Companionship During Outings</h3>
                    <p className='allp serp'>Our senior accompaniment services give both clients and their families confidence during travel. Caregivers closely monitor clients for any potential risks, provide assistance when needed, and stay attentive throughout the journey and at destinations.
                    </p>

                  </div>


                </div>

                <div className="col-lg-3 col-sm-12 col-md-12 col-xs-12 all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faShieldHalved} className="service-included-icon-svg" />
                  </div>


                  <div className="ser-text innerpage texted noborder">

                    <h3>Safety & Peace of Mind</h3>
                    <p className='allp serp'>Engaging in light physical exercise is equally essential in dementia care, as it helps keep the individual active, enhances overall well-being, and supports both physical and cognitive health-Mercy manor team is trained to assist the clients to do light exercise</p>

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

export default Escortingincluded
