import React from 'react'
import { Link } from "react-router-dom";
import heroside from '../assets/heroside.webp';

import dementiacare from '../assets/dementiacare.webp';
import nursingcare from '../assets/nursingcare.webp';
import exercise from '../assets/exercise.webp';
import companioncare from '../assets/companioncare.webp';
import homemaking from '../assets/homemaking.webp';
import escortapp from '../assets/escortapp.webp';
import psc from '../assets/psc.webp';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faList, faClipboardCheck } from "@fortawesome/free-solid-svg-icons";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import './Hero.css'

function Hero() {
  return (
    <>
      <section id='hero-section'>
        <div className='container-fluid'>
          <div className='hero-outer'>
            <div className='hero-inner'>
              <div className='hero-image'>
                <Swiper
                  className="hero-image-slider"
                  modules={[Autoplay, Navigation]}
                  autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
                  loop
                  navigation
                  pagination={false}
                >
                  <SwiperSlide>
                    <img src={heroside} className="img-fluid hero-main-img" alt="Caregiver supporting an older adult at home" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={dementiacare} className="img-fluid hero-main-img" alt="Caregiver supporting a person living with dementia" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={nursingcare} className="img-fluid hero-main-img" alt="Nurse providing care to an older adult at home" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={companioncare} className="img-fluid hero-main-img" alt="Caregiver offering personal care and companionship" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={homemaking} className="img-fluid hero-main-img" alt="Caregiver helping an older adult at home" />
                  </SwiperSlide>

                  <SwiperSlide>
                    <img src={escortapp} className="img-fluid hero-main-img" alt="Caregiver escorting a client to an appointment" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={psc} className="img-fluid hero-main-img" alt="Personal support care for an older adult at home" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={exercise} className="img-fluid hero-main-img" alt="Caregiver assisting an older adult with exercise" />
                  </SwiperSlide>
                </Swiper>
              </div>
              <div className='hero-text'>
                <span className="hero-eyebrow">TRUSTED HOME CARE IN BRITISH COLUMBIA</span>
                <h1>Professional Home Care Services for Seniors</h1>
                <h2>Helping Your Loved Ones Live Safely, Comfortably, and Independently at Home.</h2>
                <p className="hero-service-area">Mercy Manor Healthcare provides compassionate in-home care and professional nursing support for seniors in Surrey, Abbotsford, Chilliwack, and Agassiz, BC.</p>
                <div className="list-of-hero">
                  <ul>
                    <li><FontAwesomeIcon icon={faCircleCheck} className="hero-icon" />24/7 Support</li>
                    <li><FontAwesomeIcon icon={faCircleCheck} className="hero-icon" />Compassionate Support from Professional Caregivers</li>
                    <li><FontAwesomeIcon icon={faCircleCheck} className="hero-icon" />Flexible Home Care and Nursing Support</li>
                  </ul>
                </div>

                <div className='hero-cta'>
                  <Link to="/services">
                    <button className='all-button hero-action-btn'><FontAwesomeIcon icon={faList} className='hero-icon' />Our Services</button>
                  </Link>

                  <Link to="/contact">
                    <button className='all-button hero-action-btn hero-cta--complimentary hero-cta--highlighted'><FontAwesomeIcon icon={faClipboardCheck} className='hero-icon' />Free Care Assessment</button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>


      </section>
    </>
  )
}

export default Hero
