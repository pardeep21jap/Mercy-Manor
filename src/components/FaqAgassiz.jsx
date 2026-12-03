import React from 'react'
import "./Faq.css"
import faqImage from '../assets/faq.webp'

export const faqItems = [
  {
    question: "How can Mercy Manor Healthcare help seniors living in Agassiz?",
    answer: "Mercy Manor Healthcare helps seniors access professional home care and nursing care in Agassiz, BC. Our services support everyday living through personalized assistance, companionship, dementia care, household help, and other care options based on individual needs."
  },
  {
    question: "Why choose professional in-home care for an aging parent?",
    answer: "Professional home care can help older adults manage daily activities while remaining in familiar surroundings. It can also provide families with additional support when balancing caregiving responsibilities with work and other commitments."
  },
  {
    question: "Does Mercy Manor provide nursing support for seniors at home?",
    answer: "Yes, Mercy Manor Healthcare provides professional nursing care, subject to the individual's needs and service availability. Contact us to discuss your loved one's requirements and the type of nursing support that may be appropriate."
  },
  {
    question: "How does Mercy Manor support healthy mealtimes for seniors?",
    answer: "Our meal preparation services help seniors enjoy meals prepared according to their preferences and agreed dietary requirements. The meal preparation team works under the direct supervision of professional chef Mr. Simish Thomas, who has a B.Sc. in Hotel Management and Catering Science and over 15 years of professional experience in Malta and Canada."
  },
  {
    question: "Can home care support someone living with Alzheimer's disease?",
    answer: "Home-based dementia care may help individuals living with Alzheimer's disease through familiar routines, companionship, and assistance with everyday activities. Mercy Manor Healthcare can discuss your family's needs and the dementia care services available."
  },
  {
    question: "What help is available for seniors who struggle with household chores?",
    answer: "Our homemaking services can assist with routine tasks such as light housekeeping, laundry, and maintaining an organized home. This practical support can make everyday living more manageable for seniors."
  },
  {
    question: "Can a caregiver provide companionship to a senior who lives alone?",
    answer: "Companion care can provide social interaction, conversation, and shared activities for seniors who may spend much of their time alone. The type and frequency of visits can be discussed according to individual needs and availability."
  },
  {
    question: "Can seniors receive assistance when attending appointments in Agassiz?",
    answer: "Mercy Manor Healthcare offers client escort services that may help seniors attend appointments and community outings. Contact our team to discuss mobility needs, the required assistance, and service availability."
  },
  {
    question: "How do I know which home care services my family needs?",
    answer: "Start by considering which daily activities have become difficult for your loved one, whether they need professional nursing support, and how often assistance is required. Our team can discuss these needs and help you explore appropriate service options."
  },
  {
    question: "How can families in Agassiz contact Mercy Manor Healthcare?",
    answer: <>Families can contact Mercy Manor Healthcare to learn more about professional home care, nursing care, and other available services in Agassiz, BC. Call <a href="tel:+16046131246">604-613-1246</a>, email <a href="mailto:info@mercymanor.ca">info@mercymanor.ca</a>, or visit <a href="https://www.mercymanor.ca/">www.mercymanor.ca</a>.</>
  }
]

function FaqAgassiz() {
  return (
    <section id="faq-section">
      <div className="container">
        <h2 className="all-heading cen-heading">Home Care in Agassiz, BC - Frequently Asked Questions</h2>
        <div className="location-faq-content">
          <div className="location-faq-image">
            <img src={faqImage} alt="Caregiver supporting an older adult at home" />
          </div>
          <div className="location-faq-accordion">
            <div className="accordion" id="agassizFaqAccordion">
              {faqItems.map((item, index) => {
                const collapseId = `agassizFaqCollapse${index + 1}`
                const headingId = `agassizFaqHeading${index + 1}`
                const isFirst = index === 0

                return (
                  <div className="accordion-item" key={item.question}>
                    <h3 className="accordion-header" id={headingId}>
                      <button
                        className={`accordion-button${isFirst ? '' : ' collapsed'}`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#${collapseId}`}
                        aria-expanded={isFirst}
                        aria-controls={collapseId}
                      >
                        {index + 1}. {item.question}
                      </button>
                    </h3>
                    <div
                      id={collapseId}
                      className={`accordion-collapse collapse${isFirst ? ' show' : ''}`}
                      aria-labelledby={headingId}
                      data-bs-parent="#agassizFaqAccordion"
                    >
                      <div className="accordion-body">
                        <p className="allp">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FaqAgassiz