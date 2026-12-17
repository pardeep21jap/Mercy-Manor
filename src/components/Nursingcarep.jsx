import React from 'react'
import { Link } from 'react-router-dom'

function Nursingcarep() {
  return (
    <div>
      <section id='story-section'>
        <div className="container">
          <div className="outer-story">
            <div className="inner-story">
              <h2 className='all-heading cen-heading'>What Is Nursing Care?</h2>
              <h3 className='subtitle'>Expert Nursing Services You Can Trust</h3>

              <div className="storytext">
                <p>Nursing care at home is a professional healthcare service provided by licensed nurses to support individuals with medical needs, chronic conditions, post-surgery recovery, or age-related health challenges. This service can be offered in the home, hospital, or assisted living settings, depending on the client’s requirements.</p><br></br>
                <p>Our nursing services include <Link to="/senior-foot-care" className="storytext-link">mobile foot care</Link>, such as nail care and diabetic foot checks.</p><br></br>
              </div>

            </div>
          </div>
        </div>

      </section>
    </div>
  )
}

export default Nursingcarep
