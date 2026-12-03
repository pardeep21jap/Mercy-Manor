import React from 'react'
import "./Faqdementia.css"

import faq from '../assets/faq.webp';
function FaqChilliwack() {
  return (
    <div>
      <section id='faq-dementia'>
        <div className="container">
          <div className="faqdementia-outer">
            <div className="faqdementia-inner">
              <h2 className='all-heading cen-heading'>Frequently Asked Questions</h2>
              <div className="main-faqdementia">
                <div className="row faqcontet dementia-faq">

                  <div className="col-lg-6 col-xs-12 col-sm-12 col-md-12 faq-image">
                    <img src={faq} alt="Common questions about home care services in Chilliwack BC" />
                  </div>

                  <div className="col-lg-6 col-xs-12 col-sm-12 col-md-12 faq-accordion">
                    <div className="accordion" id="accordionChilliwack">
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#chilliCollapseOne" aria-expanded="true" aria-controls="chilliCollapseOne">
                            What home care services are available in Chilliwack?
                          </button>
                        </h2>
                        <div id="chilliCollapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionChilliwack">
                          <div className="accordion-body">
                            <p className='allp'>Every family has different needs, so the right support can look different from one person to another. Mercy Manor can help with everyday tasks such as personal care, companionship, meal preparation, light housekeeping, mobility assistance, and appointment support. We also provide specialized support for seniors who may need dementia care or additional help managing their daily routines at home.</p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#chilliCollapseTwo" aria-expanded="false" aria-controls="chilliCollapseTwo">
                            How does private home care in Chilliwack work?
                          </button>
                        </h2>
                        <div id="chilliCollapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionChilliwack">
                          <div className="accordion-body">
                            <p className='allp'>Private home care gives families more flexibility when arranging support for a loved one. We first take the time to understand what kind of help is needed, what the person's normal routine looks like, and what matters most to them. From there, we can discuss a care schedule and services that make sense for their situation. The goal is to provide helpful support without taking away the senior's sense of independence.</p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#chilliCollapseThree" aria-expanded="false" aria-controls="chilliCollapseThree">
                            Do you provide senior home care in Chilliwack?
                          </button>
                        </h2>
                        <div id="chilliCollapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionChilliwack">
                          <div className="accordion-body">
                            <p className='allp'>Yes. We support seniors who want to continue living in the comfort and familiarity of their own homes. Some people may only need help with a few daily tasks, while others may benefit from more regular assistance. Our caregivers can provide practical help and companionship while treating each senior with patience, dignity, and respect.</p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#chilliCollapseFour" aria-expanded="false" aria-controls="chilliCollapseFour">
                            Do you provide dementia care in Chilliwack?
                          </button>
                        </h2>
                        <div id="chilliCollapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionChilliwack">
                          <div className="accordion-body">
                            <p className='allp'>Yes. Caring for someone living with dementia can be challenging for the whole family, especially as their needs change over time. Our caregivers can provide support with daily routines, companionship, personal care, meals, and other activities while creating a calm and familiar environment. We also understand that consistency and patience are important when supporting someone with memory-related challenges.</p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#chilliCollapseFive" aria-expanded="false" aria-controls="chilliCollapseFive">
                            Do you provide 24-hour home care?
                          </button>
                        </h2>
                        <div id="chilliCollapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionChilliwack">
                          <div className="accordion-body">
                            <p className='allp'>When a senior needs support throughout the day or night, having dependable care can make a significant difference for both the individual and their family. Mercy Manor can discuss extended, overnight, or ongoing care needs with families and determine what type of support is appropriate based on the person's situation and available care arrangements.</p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#chilliCollapseSix" aria-expanded="false" aria-controls="chilliCollapseSix">
                            Can you help seniors after hospital discharge?
                          </button>
                        </h2>
                        <div id="chilliCollapseSix" className="accordion-collapse collapse" data-bs-parent="#accordionChilliwack">
                          <div className="accordion-body">
                            <p className='allp'>Yes. Coming home after a hospital stay can be difficult, particularly when someone is still weak or has temporarily lost some of their independence. We can provide practical assistance with daily activities, meals, personal care, mobility, companionship, and settling back into a normal routine. Having someone available during this transition can also give family members greater peace of mind while their loved one recovers.</p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#chilliCollapseSeven" aria-expanded="false" aria-controls="chilliCollapseSeven">
                            How can I arrange home care for my loved one?
                          </button>
                        </h2>
                        <div id="chilliCollapseSeven" className="accordion-collapse collapse" data-bs-parent="#accordionChilliwack">
                          <div className="accordion-body">
                            <p className='allp'>The easiest place to start is simply by talking with us about what is happening at home and what kind of help your loved one needs. You do not need to have everything figured out before contacting us. We can listen to your concerns, learn about your family member's daily routine and care needs, and discuss possible options with you. From there, we can work together to determine the next steps and create a care arrangement that feels right for your family.</p>
                          </div>
                        </div>
                      </div>
                    </div>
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

export default FaqChilliwack
