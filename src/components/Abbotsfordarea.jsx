import React from 'react'
import './Abbotsfordarea.css'

const defaultFeatures = [
  {
    title: 'Daily living support',
    text: 'Compassionate help with everyday activities at home.',
    icon: (
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
    ),
  },
  {
    title: 'Companionship',
    text: 'Friendly, consistent caregivers who reduce isolation.',
    icon: (
      <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 0 1 12 6.1a5 5 0 0 1 7.5 6.5z" />
    ),
  },
  {
    title: 'Safety & independence',
    text: 'Support that keeps seniors safe while respecting their freedom.',
    icon: (
      <path d="M12 3 5 6v5c0 4.4 3 8.4 7 10 4-1.6 7-5.6 7-10V6z" />
    ),
  },
  {
    title: 'Family partnership',
    text: 'Care plans shaped together with you and your loved one.',
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8" />
        <path d="M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
      </>
    ),
  },
]

const defaultParagraphs = [
  'At Mercy Manor Health Care, we deliver in-home care Abbotsford families can rely on. We know how important it is for seniors to stay in a familiar, comfortable environment while getting the help they need.',
  'By working closely with families, we make sure every client receives personalized care that reflects their lifestyle, preferences and individual needs.',
]

function Abbotsfordarea({
  eyebrow = 'Home Care in Abbotsford, BC',
  title = 'Trusted in-home senior care, built around each family',
  paragraphs = defaultParagraphs,
  features = defaultFeatures,
}) {
  return (
    <section className="abb-intro" id="location-section">
      <div className="abb-intro__inner">
        <div className="abb-intro__text">
          <p className="abb-intro__eyebrow">{eyebrow}</p>
          <h2 className="abb-intro__title">{title}</h2>
          {paragraphs.map((text) => (
            <p className="abb-intro__p" key={text}>{text}</p>
          ))}
        </div>

        <div className="abb-intro__grid">
          {features.map((f) => (
            <div className="abb-card" key={f.title}>
              <svg
                className="abb-card__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {f.icon}
              </svg>
              <h3 className="abb-card__title">{f.title}</h3>
              <p className="abb-card__text">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Abbotsfordarea
