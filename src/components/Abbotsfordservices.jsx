import React, { useState } from 'react'
import ServiceIcon from './ServiceIcon'
import ServiceCards from './ServiceCards'
import { counsellingServices } from './counsellingServices'
import './Abbotsfordservices.css'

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
    services: counsellingServices,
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
              <ServiceIcon name={t.icon} className="abb-svc__tab-icon" />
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
          <ServiceCards services={current.services} />
        </div>
      </div>
    </section>
  )
}

export default Abbotsfordservices
