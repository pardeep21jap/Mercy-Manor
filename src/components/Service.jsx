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
import counselling from '../assets/cli-cou.webp';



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
    {
      category: "nursing-care",
      title: "Clinical Counselling",
      description: "Confidential individual, couples and family counselling that supports emotional well-being, coping and healthier relationships.",
      image: counselling,
      link: "/counselling",
      alt: "A client talking openly while a counsellor listens and takes notes"
    },
  ];
  const visibleServices = servicesData.filter((service) => service.category === activeTab);
  const introContent = activeTab === 'home-care'
    ? {
      heading: 'What is Home Care?',
      paragraph: 'Home care is professional, personalized support provided to individuals in the comfort of their own homes, helping them maintain their independence, dignity, safety, and quality of life. At Mercy Manor Health Care, we provide compassionate home care services tailored to the unique needs of seniors.'
    }
    : {
      heading: 'What is Nursing Care?',
      paragraph: 'Nursing care involves professional healthcare support provided by qualified nurses to help individuals manage their health conditions, recover from illness or surgery, and maintain their overall well-being. At Mercy Manor Health Care, our nursing care services focus on providing compassionate, personalized support based on each client\'s health needs and care requirements.'
    };
  const handleTabKeyDown = (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;

    event.preventDefault();
    const nextTab = event.key === 'Home' || (event.key === 'ArrowLeft' && activeTab === 'nursing-care')
      ? 'home-care'
      : 'nursing-care';
    setActiveTab(nextTab);
    document.getElementById(`${nextTab}-tab`)?.focus();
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
            <button
              className={`abb-svc__tab${activeTab === 'home-care' ? ' is-active' : ''}`}
              id="home-care-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === 'home-care'}
              aria-controls="services-panel"
              tabIndex={activeTab === 'home-care' ? 0 : -1}
              onKeyDown={handleTabKeyDown}
              onClick={() => setActiveTab('home-care')}
            >
              Home Care
            </button>
            <button
              className={`abb-svc__tab${activeTab === 'nursing-care' ? ' is-active' : ''}`}
              id="nursing-care-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === 'nursing-care'}
              aria-controls="services-panel"
              tabIndex={activeTab === 'nursing-care' ? 0 : -1}
              onKeyDown={handleTabKeyDown}
              onClick={() => setActiveTab('nursing-care')}
            >
              Nursing Care
            </button>
          </div>

          <div className="main-services" id="services-panel" role="tabpanel" aria-labelledby={`${activeTab}-tab`}>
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
