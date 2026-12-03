import React from 'react'
import "./Dementiaincluded.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDumbbell, faPills, faPuzzlePiece, faUtensils } from "@fortawesome/free-solid-svg-icons";

function Dementiaincluded() {
  return (
    <div>
      <section id='service-included'>
        <div className="container">
          <div className="outer-service-included">
            <div className="inner-service-included">
              <h2 className='all-heading cen-heading'>Our In-Home Dementia Care Services Include</h2>

              <div className="main-services own-dementiaincluded">

                <div className="all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faPills} className="service-included-icon-svg" />
                  </div>

                  <div className="ser-text innerpage texted noborder">


                    <h3>Medication reminder </h3>
                    <p className='allp serp'>As part of our dementia home care services, we provide gentle and timely medication reminders to ensure clients take their prescribed medications consistently and safely, supporting their overall health and well-being.</p>

                  </div>


                </div>

                <div className="all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faUtensils} className="service-included-icon-svg" />
                  </div>

                  <div className="ser-text innerpage texted noborder">


                    <h3>Assisting with diet</h3>
                    <p className='allp serp' >At Mercy Manor, our diet services are supported and supervised by a certified and experienced chef. Through professional oversight and continuous quality monitoring, our staff guarantees that our diet services not only support physical health but also enhance the comfort and satisfaction of our clients.</p>

                  </div>


                </div>

                <div className="all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faPuzzlePiece} className="service-included-icon-svg" />
                  </div>

                  <div className="ser-text innerpage texted noborder">

                    <h3>Indoor recreational activities</h3>
                    <p className='allp serp'>In the context of dementia care, maintaining client engagement and minimizing exposure to potential stressors is paramount. To this end, we provide gentle,
                      stimulating indoor recreational activities—such as reading, puzzles, and
                      interactive games—designed to promote cognitive engagement and emotional
                      well-being
                    </p>

                  </div>


                </div>

                <div className="all-services dementiasser">

                  <div className="service-included-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faDumbbell} className="service-included-icon-svg" />
                  </div>


                  <div className="ser-text innerpage texted noborder">

                    <h3>Light exercise</h3>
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

export default Dementiaincluded
