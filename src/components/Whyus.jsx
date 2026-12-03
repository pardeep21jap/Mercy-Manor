import React from 'react'
import "./Whyus.css"

function Whyus() {
  return (
    <section id='why-us-section'>
      <div className="container-fluid">
        <div className="whyus-layout">
          <div className="whyus-intro">

            <h2>Why Choose Mercy Manor?</h2>
            <p>Care built around comfort, dignity, and the freedom to live well at home.</p>
          </div>

          <ol className="whyus-timeline">
            <li className="whyus-item">
              <span className="whyus-number">1</span>
              <div>
                <h3>Trust and professionalism</h3>
                <p>Dependable senior home care, delivered with professionalism and respect.</p>
              </div>
            </li>
            <li className="whyus-item">
              <span className="whyus-number">2</span>
              <div>
                <h3>Personalized care</h3>
                <p>Every care plan is tailored to each person's health needs, routines, and lifestyle.</p>
              </div>
            </li>
            <li className="whyus-item">
              <span className="whyus-number">3</span>
              <div>
                <h3>Flexible appointment times</h3>
                <p>Convenient scheduling to better fit your family's needs and daily routine.</p>
              </div>
            </li>
            <li className="whyus-item">
              <span className="whyus-number">4</span>
              <div>
                <h3>Certified and trained staff</h3>
                <p>Skilled, dedicated caregivers provide safe and effective support.</p>
              </div>
            </li>
            <li className="whyus-item">
              <span className="whyus-number">5</span>
              <div>
                <h3>Affordable and accessible</h3>
                <p>Quality home care designed to be accessible when you need support.</p>
              </div>
            </li>
            <li className="whyus-item">
              <span className="whyus-number">6</span>
              <div>
                <h3>Patient-centered approach</h3>
                <p>Your comfort, needs, and preferences guide every care decision.</p>
              </div>
            </li>
            <li className="whyus-item">
              <span className="whyus-number">7</span>
              <div>
                <h3>Compassionate environment</h3>
                <p>We create a warm, supportive, and reassuring experience for every client.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Whyus
