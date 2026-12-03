import './Who.css'
import './Abbotsfordarea.css'
import { Link } from "react-router-dom";

const aboutFeatures = [
  {
    title: 'Founded by registered nurses',
    text: 'Clinical know-how guides every care plan we create.',
    icon: (
      <>
        <path d="M12 3 5 6v5c0 4.4 3 8.4 7 10 4-1.6 7-5.6 7-10V6z" />
        <path d="M12 9v6M9 12h6" />
      </>
    ),
  },
  {
    title: 'Personalized care',
    text: 'Support tailored to each person’s needs, preferences and routines.',
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="m15.5 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Dignity & independence',
    text: 'Helping seniors stay safe and comfortable in their own homes.',
    icon: (
      <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 0 1 12 6.1a5 5 0 0 1 7.5 6.5z" />
    ),
  },
  {
    title: 'Four BC communities',
    text: 'Serving Surrey, Abbotsford, Chilliwack and Agassiz.',
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
]

function Who() {
  return (
    <section className="abb-intro who-new" aria-labelledby="who-title">
      <div className="abb-intro__inner">
        <div className="abb-intro__text">
          <p className="abb-intro__eyebrow">About Us</p>
          <h2 className="abb-intro__title" id="who-title">Your health, our mission</h2>
          <p className="abb-intro__p">
            Mercy Manor Health Care Limited is a trusted provider of professional home care services in Surrey, Abbotsford, Chilliwack, and Agassiz, British Columbia. We help seniors receive compassionate, personalized care in the comfort and familiarity of their own homes.
          </p>
          <p className="abb-intro__p">
            Founded by a team of registered nurses, Mercy Manor is committed to delivering high-quality in-home care and senior home care services tailored to each individual's needs, preferences, and daily routines. Our goal is to support families while helping clients maintain their comfort, dignity, safety, and independence.
          </p>
          <p className="abb-intro__p">
            We believe everyone deserves respectful and compassionate care. Through personalized home care support, we help older adults remain comfortable and independent at home while giving families greater peace of mind.
          </p>
          <Link to="/about-us" className="who-new__link">
            Learn more about us
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <div className="abb-intro__grid">
          {aboutFeatures.map((f) => (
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

export default Who;
