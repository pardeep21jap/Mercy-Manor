import React, { useState } from 'react'
import "./Abbotsfordservices.css"
import "./Service.css"
import { Link, useLocation } from "react-router-dom";
import dementiacare from '../assets/dementiacare.webp';
import companioncare from '../assets/companioncare.webp';
import escortapp from '../assets/escortapp.webp';
import homemaking from '../assets/homemaking.webp';
import chefmealprep from '../assets/chefmealprep.webp';
import medicins from '../assets/medicins.webp';
import psc from '../assets/psc.webp';
import footcare from '../assets/footcare.webp';
import ServiceCards from './ServiceCards';
import { counsellingServices } from './counsellingServices';



const TABS = [
  {
    id: 'home-care',
    label: 'Home Care',
    heading: 'What is Home Care?',
    paragraph: 'Home care is professional, personalized support provided to individuals in the comfort of their own homes, helping them maintain their independence, dignity, safety, and quality of life. At Mercy Manor Health Care, we provide compassionate home care services tailored to the unique needs of seniors.',
  },
  {
    id: 'nursing-care',
    label: 'Nursing Care',
    heading: 'What is Nursing Care?',
    paragraph: "Nursing care involves professional healthcare support provided by qualified nurses to help individuals manage their health conditions, recover from illness or surgery, and maintain their overall well-being. At Mercy Manor Health Care, our nursing care services focus on providing compassionate, personalized support based on each client's health needs and care requirements.",
  },
  {
    id: 'counselling',
    label: 'Clinical Counselling',
    heading: 'What is Clinical Counselling?',
    paragraph: 'Clinical counselling offers a supportive, confidential, and non-judgmental space to explore concerns, develop coping strategies, strengthen relationships, and work toward personal growth. At Mercy Manor Health Care, we support individuals, couples, and families.',
  },
]

function Service() {
  const [activeTab, setActiveTab] = useState('home-care');
  const { pathname } = useLocation();
  const servicesData = [
    {
      category: "nursing-care",
      title: "Dementia Care",
      description: "Dementia care is a specialized type of support designed for individuals living with dementia, including Alzheimer’s disease and other memory-related conditions. It focuses on helping the person maintain safety.",
      image: dementiacare,
      link: "/dementia-care",
      alt: "Mercy Manor Home Care providing dementia home care services"
    },
    {
      category: "home-care",
      title: "Companion care",
      description: "At Mercy Manor Health Care, we understand that emotional well-being is just as important as physical health—especially for our elderly clients. Our Companion Care Services are designed to bring warmth, comfort, and meaningful connection.",
      image: companioncare,
      link: "/companion-care",
      alt: "Mercy Manor Health Care offering companion care services in British Columbia"
    },

    {
      category: "home-care",
      title: "Home making",
      description: "At Mercy Manor Health Care, we understand that a clean, organized, and comfortable home environment plays a vital role in maintaining the overall well-being and independence of our clients. It is especially helpful for seniors, people with disabilities.",
      image: homemaking,
      link: "/homemaking",
      alt: "Professional home care support for daily chores and housekeeping"
    },
    {
      category: "home-care",
      title: "Meal preparation",
      description: "At Mercy Manor, our diet services are supported and supervised by a certified and experienced chef. Through professional oversight and continuous quality monitoring, our staff guarantees that our diet services not only support physical health but.",
      image: chefmealprep,
      link: "/mealprep",
      alt: "Mercy Manor Health Care providing healthy meal prep for elderly clients"
    },
    {
      category: "home-care",
      title: "Escorting client appointments",
      description: "At Mercy Manor Health Care, we understand that getting to and from appointments can sometimes be challenging for our clients. Our compassionate and trained staff provide escort services to ensure clients attend their medical, therapy.",
      image: escortapp,
      link: "/escorting-care",
      alt: "Trusted in-home care escort services in Surrey and Abbotsford"
    },
    {
      category: "nursing-care",
      title: "Post-Surgery Care",
      description: "Professional nursing support to help clients recover safely and comfortably at home after surgery.",
      image: psc,
      link: "/nursing-care",
      alt: "Nurse assisting a client with post-surgery recovery at home"
    },
    {
      category: "nursing-care",
      title: "Foot Care",
      description: "Thoughtful nursing support for foot health, comfort, and everyday mobility.",
      image: footcare,
      link: "/senior-foot-care",
      alt: "Nursing care supporting foot health and comfort"
    },
    {
      category: "nursing-care",
      title: "Medication Management",
      description: "Nursing support to help clients manage medications safely and follow their care plan.",
      image: medicins,
      link: "/nursing-care",
      alt: "Medication management support from a home care nurse"
    },
  ];
  const visibleServices = servicesData.filter((service) => service.category === activeTab);
  const introContent = TABS.find((tab) => tab.id === activeTab);
  const handleTabKeyDown = (event) => {
    const current = TABS.findIndex((tab) => tab.id === activeTab);
    const next = {
      ArrowLeft: (current - 1 + TABS.length) % TABS.length,
      ArrowRight: (current + 1) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActiveTab(TABS[next].id);
    document.getElementById(`${TABS[next].id}-tab`)?.focus();
  };

  return (
    <section id='services-section'>

      <div className="container">

        <div className="service-inner">
          <div className="service-intro">
            <p className="abb-svc__eyebrow">Our Services</p>
            <h2 className="abb-svc__title">{introContent.heading}</h2>
            <p className="abb-svc__lead">{introContent.paragraph}</p>
          </div>

          <div className="abb-svc__tabs service-tabs-new" role="tablist" aria-label="Service categories">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`abb-svc__tab${activeTab === tab.id ? ' is-active' : ''}`}
                id={`${tab.id}-tab`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls="services-panel"
                tabIndex={activeTab === tab.id ? 0 : -1}
                onKeyDown={handleTabKeyDown}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={activeTab === 'counselling' ? 'service-icon-cards' : 'main-services'} id="services-panel" role="tabpanel" aria-labelledby={`${activeTab}-tab`}>
            {activeTab === 'counselling' && <ServiceCards services={counsellingServices} />}
            {visibleServices.map((service) => (
              <article className="service-card" key={service.title}>
                <img src={service.image} alt={service.alt} />
                <div className="ser-text innerpage texted noborder service-card-content">
                  <h3>{service.title}</h3>
                  <Link to={service.link} className='all-button servbtn'>Read More...</Link>
                </div>
              </article>
            ))}

          </div>

          {pathname === '/' && (
            <div className="service-feature-line">
              <h3 className="service-feature-title">Mobile foot care</h3>
              <p className="service-feature-text">
                Nail trimming, corn and callus care and diabetic foot checks in your own home.{' '}
                <Link to="/senior-foot-care" className="service-feature-link">
                  Mobile foot care by nurses <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          )}

          {pathname === '/services' && (
            <div className="service-feature-line">
              <h3 className="service-feature-title">Foot care</h3>
              <p className="service-feature-text">
                A Registered Nurse with foot care certification visits you at home for nail
                trimming, corn and callus care and diabetic foot checks. Learn more about our{' '}
                <Link to="/senior-foot-care" className="service-feature-link">mobile foot care</Link>.
              </p>
            </div>
          )}

          {pathname === '/' && (
            <div className="service-all-link-wrap">
              <Link to="/services" className="all-button">View All Services</Link>
            </div>
          )}

        </div>
      </div>
    </section >
  )
}

export default Service
