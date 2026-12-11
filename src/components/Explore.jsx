import React from 'react'
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import dementia from '../assets/dementia.webp';
import companion from '../assets/companion.webp';
import nurse from '../assets/nurse.webp';
import food from '../assets/food.webp';
import appoint from '../assets/appoint.webp';
import house from '../assets/house.webp';
import counselling from '../assets/cli-cou.webp';
import footcare from '../assets/footcare.webp';
import './Explore.css';
function Explore() {
  return (
    <div>
      <section id='explore-section'>
        <div className='container'>
          <div className='explore-outer'>
            <div className='explore-inner'>
              <h2 className='all-heading cen-heading'>Explore Other Home Care Services We Offer</h2>

              <div className='all-services-cards'>
                <div className='explore-card'>
                  <img src={dementia} alt="Caregiver supporting a senior living with dementia" />
                  <h3>Dementia Care</h3>
                  <Link to="/dementia-care">
                    <button className='explore-btn'>Learn More... <FontAwesomeIcon icon={faArrowRight} className='expo-icon' /></button>
                  </Link>
                </div>
                <div className='explore-card'>
                  <img src={companion} alt="Caregiver sharing friendly companionship with a senior" />
                  <h3>Companion Care</h3>
                  <Link to="/companion-care">
                    <button className='explore-btn'>Learn More... <FontAwesomeIcon icon={faArrowRight} className='expo-icon' /></button>
                  </Link>
                </div>
                <div className='explore-card'>
                  <img src={appoint} alt="Caregiver escorting a senior to an appointment" />
                  <h3>Escorting Services</h3>
                  <Link to="/escorting-care">
                    <button className='explore-btn'>Learn More... <FontAwesomeIcon icon={faArrowRight} className='expo-icon' /></button>
                  </Link>
                </div>
                <div className='explore-card'>
                  <img src={nurse} alt="Nurse providing in-home nursing care to a senior" />
                  <h3>Nursing Care</h3>
                  <Link to="/nursing-care">
                    <button className='explore-btn'>Learn More... <FontAwesomeIcon icon={faArrowRight} className='expo-icon' /></button>
                  </Link>
                </div>
                <div className='explore-card'>
                  <img src={food} alt="Freshly prepared, nutritious meal for a senior" />
                  <h3>Meal Preparation</h3>
                  <Link to="/mealprep">
                    <button className='explore-btn'>Learn More... <FontAwesomeIcon icon={faArrowRight} className='expo-icon' /></button>
                  </Link>
                </div>
                <div className='explore-card'>
                  <img src={house} alt="Caregiver helping with light housekeeping at home" />
                  <h3>Home Making</h3>
                  <Link to="/homemaking">
                    <button className='explore-btn'>Learn More... <FontAwesomeIcon icon={faArrowRight} className='expo-icon' /></button>
                  </Link>
                </div>
                <div className='explore-card'>
                  <img className="explore-photo" src={footcare} alt="Nurse providing gentle foot care to a senior" />
                  <h3>Foot Care</h3>
                  <Link to="/senior-foot-care">
                    <button className='explore-btn'>Learn More... <FontAwesomeIcon icon={faArrowRight} className='expo-icon' /></button>
                  </Link>
                </div>
                <div className='explore-card'>
                  <img className="explore-photo" src={counselling} alt="Counsellor listening to a client during a counselling session" />
                  <h3>Clinical Counselling</h3>
                  <Link to="/counselling">
                    <button className='explore-btn'>Learn More... <FontAwesomeIcon icon={faArrowRight} className='expo-icon' /></button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section >
    </div >
  )
}

export default Explore
