import React from 'react'
import "./Banner.css"
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBowlFood, faLocationDot, faPhone, faUserNurse } from "@fortawesome/free-solid-svg-icons";
import defaultBannerImage from "../assets/companioncare2.webp";
import blogBackgroundImage from "../assets/blogbg.png";

// function Banner() {
function Banner({ title, subtitleba, bannerImage, compact = false, mobile300 = false, blogPage = false, locationName = "", aboutPage = false, dementiaPage = false, companionPage = false, escortPage = false, homemakingPage = false, mealprepPage = false, nursingPage = false, footCarePage = false, imageAlt = "banner", heading }) {
  const imgSrc = blogPage ? blogBackgroundImage : (bannerImage || defaultBannerImage);
  const isSplitHero = Boolean(locationName || aboutPage || dementiaPage || companionPage || escortPage || homemakingPage || mealprepPage || nursingPage || footCarePage);

  const scrollToCta = (e) => {
    const element = document.getElementById('cta-section');
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      <section id='banner-section'>
        <div className="container-fluid">
          <div className={`banner-inner${compact ? ' banner-inner--compact' : ''}${mobile300 ? ' banner-inner--mobile300' : ''}${blogPage ? ' banner-inner--blog' : ''}${isSplitHero ? ' banner-inner--location' : ''}`}>
            <img src={imgSrc} alt={imageAlt} />
            <div className={`banner-text${isSplitHero ? ' banner-text--location' : ''}`}>
              {isSplitHero && <p className="location-banner-kicker">{aboutPage ? 'About Mercy Manor Health Care' : dementiaPage ? 'Dementia & Memory Care' : companionPage ? 'Companion Care for Seniors' : escortPage ? 'Client Escort Services' : homemakingPage ? 'Homemaking Services' : mealprepPage ? 'Meal Preparation for Seniors' : nursingPage ? 'In-Home Nursing Care' : footCarePage ? 'Nursing Foot Care' : `Home care services · ${locationName}, BC`}</p>}
              <h1>{heading ? heading : aboutPage ? <>Caring for Your Family <em>Like Our Own</em></> : dementiaPage ? <>Patient, Loving Dementia Care <em>at Home</em></> : companionPage ? <>A Friendly Face, <em>Every Visit</em></> : escortPage ? <>A Steady Hand, <em>Every Step of</em> the Way</> : homemakingPage ? <>Comfort Starts with a <em>Cared-For</em> Home</> : mealprepPage ? <>Chef-Guided Meals, <em>Made with Care</em></> : nursingPage ? <>Skilled Nursing, <em>Right at Home</em></> : footCarePage ? <>Gentle Foot Care, <em>Right at Home</em></> : isSplitHero ? <>Home health care services in <em>{locationName}</em> BC</> : title}</h1>
              <h2>{subtitleba}</h2>
              {isSplitHero ? (
                <>
                  {footCarePage && (
                    <p className="location-banner-nursing-note">
                      <FontAwesomeIcon icon={faUserNurse} className="location-banner-icon" />
                      Provided by Registered &amp; Licensed Nurses
                    </p>
                  )}
                  {nursingPage && (
                    <p className="location-banner-nursing-note">
                      <FontAwesomeIcon icon={faUserNurse} className="location-banner-icon" />
                      Care by Registered &amp; Licensed Nurses
                    </p>
                  )}
                  {mealprepPage && (
                    <p className="location-banner-chef-note">
                      <FontAwesomeIcon icon={faBowlFood} className="location-banner-icon" />
                      Supervised by a Professional Chef
                    </p>
                  )}
                  <div className="location-banner-actions">
                    <Link className="location-banner-button location-banner-button--primary" to="/#cta-section" onClick={scrollToCta}>
                      {aboutPage ? 'Get in Touch' : dementiaPage ? 'Book a Care Assessment' : companionPage ? 'Schedule a Visit' : escortPage ? 'Arrange an Escort' : homemakingPage ? 'Book Homemaking Help' : mealprepPage ? 'Plan Your Meals' : nursingPage ? 'Request a Nurse Visit' : footCarePage ? 'Book a Foot Care Visit' : 'Book a Home Visit'} <FontAwesomeIcon icon={faArrowRight} className="location-banner-icon" />
                    </Link>
                    <a className="location-banner-button location-banner-button--phone" href="tel:+16046131246">
                      <FontAwesomeIcon icon={faPhone} className="location-banner-icon" /> 604-613-1246
                    </a>
                  </div>
                  <p className="location-banner-note">
                    <FontAwesomeIcon icon={faLocationDot} className="location-banner-icon" />
                    {aboutPage
                      ? "Rooted in Surrey · Abbotsford · Chilliwack · Agassiz, BC"
                      : dementiaPage
                        ? "Serving Surrey · Abbotsford · Chilliwack · Agassiz, BC"
                        : companionPage
                          ? "Serving Surrey · Abbotsford · Chilliwack · Agassiz, BC"
                          : escortPage
                            ? "Serving Surrey · Abbotsford · Chilliwack · Agassiz, BC"
                            : homemakingPage
                              ? "Serving Surrey · Abbotsford · Chilliwack · Agassiz, BC"
                              : mealprepPage
                                ? "Serving Surrey · Abbotsford · Chilliwack · Agassiz, BC"
                                : (nursingPage || footCarePage)
                                  ? "Serving Surrey · Abbotsford · Chilliwack · Agassiz, BC"
                                  : locationName === "Abbotsford"
                                    ? "Local caregivers serving Abbotsford and the Fraser Valley"
                                    : `Local caregivers serving ${locationName} and nearby communities`}
                  </p>
                </>
              ) : (
                <Link to="/#cta-section" onClick={scrollToCta}>
                  <button className='all-button hero-cta'><FontAwesomeIcon icon={faPhone} className='hero-icon' />Start Your Care Today </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section >
    </div >
  )
}

export default Banner
