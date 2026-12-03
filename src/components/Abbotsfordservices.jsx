import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Abbotsfordservices.css'

const Icon = ({ children, className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

const icons = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.4 3 8.4 7 10 4-1.6 7-5.6 7-10V6z" />
      <path d="M12 9v6M9 12h6" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8" />
      <path d="M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
    </>
  ),
  bowl: (
    <>
      <path d="M3 12h18a9 9 0 0 1-18 0z" />
      <path d="M8 21h8" />
      <path d="M10 3c-.8 1 .8 2 0 3M14 3c-.8 1 .8 2 0 3" />
    </>
  ),
  car: (
    <>
      <path d="M5 11 6.6 6.6A2 2 0 0 1 8.5 5.3h7a2 2 0 0 1 1.9 1.3L19 11" />
      <rect x="3" y="11" width="18" height="6" rx="2" />
      <path d="M6 17v2M18 17v2" />
      <circle cx="7.5" cy="14" r=".6" fill="currentColor" />
      <circle cx="16.5" cy="14" r=".6" fill="currentColor" />
    </>
  ),
  bandage: (
    <>
      <rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-45 12 12)" />
      <path d="M10.5 10.5h.01M13.5 13.5h.01M13.5 10.5h.01M10.5 13.5h.01" />
    </>
  ),
  pill: (
    <>
      <rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-45 12 12)" />
      <path d="m8.5 8.5 7 7" />
    </>
  ),
  brain: (
    <>
      <path d="M9.5 4A3 3 0 0 0 6.6 6.3 3 3 0 0 0 4.5 11a3 3 0 0 0 1 4.6A3 3 0 0 0 9.5 20H12V4z" />
      <path d="M14.5 4a3 3 0 0 1 2.9 2.3 3 3 0 0 1 2.1 4.7 3 3 0 0 1-1 4.6 3 3 0 0 1-4 4.4H12" />
    </>
  ),
  foot: (
    <>
      <path d="M8 21c-2.5 0-3.5-2-3-4.5L6.5 10c.6-2.6 4.5-2.6 5 .3l.6 3.7c.5 3-1.1 7-4.1 7z" />
      <circle cx="11" cy="4.5" r="1.2" />
      <circle cx="14.2" cy="5.6" r="1" />
      <circle cx="16.4" cy="7.6" r=".9" />
      <circle cx="17.6" cy="10.2" r=".8" />
    </>
  ),
  chat: (
    <>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.8A8 8 0 1 1 21 12z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  heart: <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 0 1 12 6.1a5 5 0 0 1 7.5 6.5z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
}

const tabs = [
  {
    id: 'home',
    label: 'Home Care',
    icon: 'home',
    intro:
      'Non-medical support from caring, consistent caregivers that helps seniors live safely and comfortably at home.',
    services: [
      {
        title: 'Companion Care',
        text: 'Friendly companionship and emotional support that ease loneliness and isolation.',
        icon: 'users',
        to: '/companion-care',
      },
      {
        title: 'Homemaking',
        text: 'Light housekeeping to keep the home clean, safe and comfortable.',
        icon: 'home',
        to: '/homemaking',
      },
      {
        title: 'Meal Preparation',
        text: 'Nutritious meal planning and preparation that supports healthy daily living.',
        icon: 'bowl',
        to: '/mealprep',
      },
      {
        title: 'Escorting Client',
        text: 'Safe accompaniment to medical appointments, social events and everyday errands.',
        icon: 'car',
        to: '/escorting-care',
      },
    ],
  },
  {
    id: 'nursing',
    label: 'Nursing Care',
    icon: 'shield',
    intro:
      'Professional, clinically-informed care that supports health, memory and comfort for seniors with more complex needs.',
    services: [
      {
        title: 'Dementia Care',
        text: 'Compassionate support for seniors living with memory loss and cognitive challenges.',
        icon: 'brain',
        to: '/dementia-care',
      },
      {
        title: 'Post Surgery Care',
        text: 'Skilled recovery support at home after surgery or a hospital stay.',
        icon: 'bandage',
        to: '/home-care-after-hospital-discharge',
      },
      {
        title: 'Foot Care',
        text: 'Gentle, professional foot care that keeps seniors comfortable and mobile.',
        icon: 'foot',
        to: '/senior-foot-care',
      },
      {
        title: 'Medication Management',
        text: 'Reminders, monitoring and support so medications are taken safely and on time.',
        icon: 'pill',
        to: '/nursing-care',
      },
    ],
  },
  {
    id: 'counselling',
    label: 'Clinical Counselling',
    icon: 'chat',
    intro:
      'A supportive, confidential and non-judgmental space to explore concerns, build coping strategies and strengthen relationships.',
    services: [
      {
        title: 'Individual Counselling',
        text: 'Personalized support for anxiety, depression, stress, trauma, self-esteem and personal growth.',
        icon: 'person',
        to: '/counselling',
      },
      {
        title: 'Couples Counselling',
        text: 'Improve communication, resolve conflict, rebuild trust and strengthen emotional connection.',
        icon: 'heart',
        to: '/counselling',
      },
      {
        title: 'Family Counselling',
        text: 'Support for families facing conflict, parenting challenges, changing dynamics or life transitions.',
        icon: 'users',
        to: '/counselling',
      },
    ],
  },
]

function Abbotsfordservices({
  title = 'Personalized home care services in Abbotsford',
  lead = 'Senior home care Abbotsford families trust — from everyday help around the house to professional nursing support.',
}) {
  const [active, setActive] = useState('home')
  const current = tabs.find((t) => t.id === active)

  return (
    <section className="abb-svc" id="hc-services">
      <div className="abb-svc__inner">
        <div className="abb-svc__head">
          <div>
            <p className="abb-svc__eyebrow">Our Services</p>
            <h2 className="abb-svc__title">{title}</h2>
            <p className="abb-svc__lead">{lead}</p>
          </div>
        </div>

        <div className="abb-svc__tabs" role="tablist" aria-label="Service categories">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`abb-tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`abb-panel-${t.id}`}
              className={`abb-svc__tab${active === t.id ? ' is-active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              <Icon className="abb-svc__tab-icon">{icons[t.icon]}</Icon>
              {t.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`abb-panel-${current.id}`}
          aria-labelledby={`abb-tab-${current.id}`}
          key={current.id}
          className="abb-svc__panel"
        >
          <p className="abb-svc__intro">{current.intro}</p>
          <div className={`abb-svc__grid${current.services.length === 3 ? ' abb-svc__grid--three' : ''}`}>
            {current.services.map((s) => (
              <div className="abb-svc-card" key={s.title}>
                <span className="abb-svc-card__badge">
                  <Icon className="abb-svc-card__icon">{icons[s.icon]}</Icon>
                </span>
                <h3 className="abb-svc-card__title">{s.title}</h3>
                <p className="abb-svc-card__text">{s.text}</p>
                <Link to={s.to} className="abb-svc-card__link">
                  Learn more
                  <span className="visually-hidden"> about {s.title}</span>
                  <Icon className="abb-svc__arrow">{icons.arrow}</Icon>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Abbotsfordservices
