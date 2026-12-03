import React from 'react'
import './Faq.css'
import faqImage from '../assets/faq.webp'

const faqItems = [
  {
    question: 'What should families consider when choosing a home care provider in Surrey?',
    answer: 'Families should consider the senior\'s daily needs, caregiver qualifications, available services, communication, and the provider\'s approach to personalized care. Mercy Manor Healthcare offers professional home care and nursing care services tailored to individual requirements.'
  },
  {
    question: 'Can home care be arranged for seniors who need help with everyday routines?',
    answer: 'Yes, home care can provide assistance with agreed-upon daily activities, household tasks, meal preparation, and companionship. The level of support depends on the senior\'s abilities, preferences, and care requirements.'
  },
  {
    question: 'Does Mercy Manor Healthcare offer dementia support for families in Surrey?',
    answer: 'Yes, we provide dementia care services designed to support individuals living with dementia and Alzheimer\'s disease. Families can contact us to discuss routines, daily challenges, and appropriate support options at home.'
  },
  {
    question: 'How does Mercy Manor help seniors maintain good meal routines?',
    answer: 'Our meal preparation services for seniors are provided under the direct supervision of professional chef Mr. Simish Thomas, who holds a B.Sc. in Hotel Management and Catering Science and has over 15 years of experience in Malta and Canada. Meals are prepared according to individual preferences and agreed dietary requirements.'
  },
  {
    question: 'Can professional home care help reduce the pressure on family caregivers?',
    answer: 'Home care can provide additional support with daily responsibilities, allowing family caregivers to better balance their own commitments. Depending on the care arrangement, assistance may include companionship, homemaking, meal preparation, and other agreed-upon services.'
  },
  {
    question: 'What is included in professional nursing care at home?',
    answer: 'Nursing care may involve appropriate professional clinical support based on an individual\'s health needs and care plan. Contact Mercy Manor Healthcare to discuss the nursing services required and confirm availability and suitability.'
  },
  {
    question: 'Can seniors receive help with household tasks without moving into a care facility?',
    answer: 'Yes, homemaking and other in-home support services can help seniors manage everyday tasks while remaining in their own homes. The appropriate arrangement depends on their needs, home environment, and available support.'
  },
  {
    question: 'How can seniors get assistance with outings and appointments?',
    answer: 'Client escort services may provide assistance with attending appointments and participating in community activities. The arrangements depend on mobility, safety considerations, and the type of support required.'
  },
  {
    question: 'How do I get started with Mercy Manor Healthcare in Surrey?',
    answer: 'Start by contacting our team and explaining the kind of help your family is looking for. We can discuss your requirements, available services, scheduling options, and the next steps for arranging professional home care.'
  },
  {
    question: 'How can I request information about home care costs in Surrey?',
    answer: 'Contact Mercy Manor Healthcare directly for information about service options and pricing. The cost may depend on the type of care, required hours, schedule, and individual support needs.'
  },
  {
    question: 'Which communities does Mercy Manor Healthcare serve?',
    answer: 'Mercy Manor Healthcare serves families in Surrey, Abbotsford, Chilliwack, and Agassiz, British Columbia. Contact us to confirm availability and discuss services for your specific location.'
  },
  {
    question: 'How can I contact Mercy Manor Healthcare?',
    answer: (
      <>
        Call <a href="tel:+16046131246">604-613-1246</a>, email <a href="mailto:info@mercymanor.ca">info@mercymanor.ca</a>, or visit <a href="https://www.mercymanor.ca/" target="_blank" rel="noreferrer">www.mercymanor.ca</a> to enquire about professional home care and nursing care services in Surrey.
      </>
    )
  }
]

function FaqSurrey() {
  return (
    <section id="faq-section">
      <div className="container">
        <h2 className="all-heading cen-heading">Frequently Asked Questions About Home Care in Surrey, BC</h2>
        <div className="location-faq-content">
          <div className="location-faq-image">
            <img src={faqImage} alt="FAQ about home care services in Surrey" />
          </div>
          <div className="location-faq-accordion">
            <div className="accordion" id="surreyFaqAccordion">
              {faqItems.map((item, index) => {
                const collapseId = `surreyFaqCollapse${index + 1}`
                const headingId = `surreyFaqHeading${index + 1}`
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
                      data-bs-parent="#surreyFaqAccordion"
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

export default FaqSurrey
