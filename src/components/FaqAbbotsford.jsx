import React, { useState } from 'react'
import './FaqAbbotsford.css'

const defaultFaqItems = [
  {
    question: "What home care services does Mercy Manor Health Care provide in Abbotsford?",
    answer: "We provide professional home care and nursing services in Abbotsford, BC, in three areas: home care (companion care, homemaking, meal preparation and client escorts), nursing care (dementia care, post-surgery care, foot care and medication management) and clinical counselling (individual, couples and family) — all tailored to each senior's individual needs."
  },
  {
    question: "Does Mercy Manor provide professional nursing care at home?",
    answer: "Yes, Mercy Manor Health Care provides professional nursing care at home, subject to individual care requirements and service availability. Contact our team to discuss the nursing support your loved one needs."
  },
  {
    question: "Does Mercy Manor offer meal preparation services for seniors?",
    answer: "Yes, we provide meal preparation services for seniors under the supervision of a professional chef. Our goal is to help seniors enjoy thoughtfully prepared meals while receiving support with their everyday nutritional needs."
  },
  {
    question: "Who supervises Mercy Manor's meal preparation services?",
    answer: "Our meal preparation team works under the direct supervision of Mr. Simish Thomas, who holds a B.Sc. in Hotel Management and Catering Science and has over 15 years of professional experience in Malta and Canada."
  },
  {
    question: "Does Mercy Manor provide dementia care in Abbotsford?",
    answer: "Yes. Trained dementia caregivers help Abbotsford seniors with routines, medication reminders, meals, safety and companionship, and we offer respite care for family caregivers."
  },
  {
    question: "What is included in companion care for seniors?",
    answer: "Companion care may include friendly conversation, shared activities, social interaction, and assistance with agreed-upon daily routines to help seniors feel supported at home."
  },
  {
    question: "Can seniors receive homemaking services at home?",
    answer: "Yes, our homemaking services can include light housekeeping, laundry, and other routine household tasks to help seniors maintain a comfortable and organized living environment."
  },
  {
    question: "Does Mercy Manor provide client escort services in Abbotsford?",
    answer: "Our client escort services can help seniors with agreed-upon support for appointments and community outings, depending on their individual needs and service availability."
  },
  {
    question: "How can I arrange professional home care in Abbotsford?",
    answer: <>Contact Mercy Manor Health Care to discuss your loved one's care needs, preferred schedule, and suitable services. Call <a href="tel:+16046131246">604-613-1246</a> or email <a href="mailto:info@mercymanor.ca">info@mercymanor.ca</a>.</>
  },
  {
    question: "Which areas does Mercy Manor Health Care serve?",
    answer: "Mercy Manor Health Care serves families in Abbotsford, Surrey, Chilliwack, and Agassiz, British Columbia. Contact us to confirm availability for your location and required services."
  }
]

function FaqAbbotsford({
  title = 'Questions about home care in Abbotsford',
  faqItems = defaultFaqItems,
  className = '',
}) {
  const [open, setOpen] = useState(0)

  return (
    <section className={`abb-faq${className ? ` ${className}` : ''}`} id="faq-section">
      <div className="abb-faq__inner">
        <div className="abb-faq__side">
          <p className="abb-faq__eyebrow">FAQ</p>
          <h2 className="abb-faq__title">{title}</h2>
          <p className="abb-faq__lead">
            Can’t find what you’re looking for? Our care team is happy to help.
          </p>

          <div className="abb-faq__contact">
            <a href="tel:+16046131246" className="abb-faq__contact-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
              +1 (604) 613-1246
            </a>
            <a href="mailto:info@mercymanor.ca" className="abb-faq__contact-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              info@mercymanor.ca
            </a>
          </div>
        </div>

        <div className="abb-faq__list">
          {faqItems.map((item, index) => {
            const isOpen = open === index
            const btnId = `abb-faq-q${index}`
            const panelId = `abb-faq-a${index}`
            return (
              <div className={`abb-faq__item${isOpen ? ' is-open' : ''}`} key={item.question}>
                <h3 className="abb-faq__q">
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span className="abb-faq__toggle" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="abb-faq__a"
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FaqAbbotsford
