import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBowlFood,
  faClipboardList,
  faHeart,
  faHouse,
  faUser,
  faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons'
import chefImage from '../assets/chefmealprep.webp'
import mealImage from '../assets/foodplate.png'
import './Mealprepcare.css'

function Mealprepcare() {
  const inclusions = [
    {
      icon: faClipboardList,
      title: 'Meal planning support',
      text: 'Personalized menus and meal plans based on preferences and dietary needs.',
    },
    {
      icon: faBowlFood,
      title: 'Fresh preparation',
      text: 'Thoughtful preparation of home-style meals using suitable ingredients.',
    },
    {
      icon: faHeart,
      title: 'Balanced meal options',
      text: 'Consideration of portion sizes, nutrition, and individual dietary requirements.',
    },
    {
      icon: faWandMagicSparkles,
      title: 'Kitchen organization',
      text: 'Assistance with keeping the meal preparation area clean and organized.',
    },
    {
      icon: faUser,
      title: 'Personalized support',
      text: "Meal preparation adapted to each client's needs and level of assistance.",
    },
  ]

  return (
    <main className="mealprep-design">
      <section className="mealprep-profile" aria-labelledby="mealprep-profile-title">
        <div className="mealprep-profile-inner">
          <img className="mealprep-chef" src={chefImage} alt="Chef preparing fresh meals" />
          <div className="mealprep-profile-copy">
            <span className="mealprep-eyebrow">Under the direct supervision of</span>
            <h2 id="mealprep-profile-title" className="mealprep-profile-name">Mr. Simish Thomas</h2>
            <h3 className="mealprep-profile-qual">B.Sc. in Hotel Management and Catering Science</h3>
            <p>With over 15 years of professional experience in Malta and Canada, Mr. Simish Thomas directly supervises our meal preparation team. His expertise in food service and hospitality helps ensure that meals are prepared with care, attention to quality, and consideration for each client's individual needs.</p>
            <p>At Mercy Manor Healthcare, our aim is to make mealtimes more convenient and enjoyable for seniors through thoughtful meal preparation and dependable support at home.</p>
          </div>
        </div>
      </section>

      <section className="mealprep-overview" aria-label="Meal preparation services">
        <div className="mealprep-overview-inner">
          <article className="mealprep-intro">
            <span className="mealprep-eyebrow">Convenient</span>
            <h2>Meal Preparation Services at Home</h2>
            <p>Preparing daily meals can become challenging for seniors who need extra assistance with everyday activities. Mercy Manor offers meal preparation support designed to make mealtimes easier and more convenient in the comfort of home.</p>
            <p>Our team helps with meal preparation while considering clients' preferences, routines, and individual needs.</p>
          </article>

          <div className="mealprep-inclusions">
            <span className="mealprep-eyebrow">What our meal preparation service includes</span>
            <ul>
              {inclusions.map((item) => (
                <li key={item.title}>
                  <span className="mealprep-inclusion-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={item.icon} className="" />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mealprep-independence" aria-labelledby="mealprep-independence-title">
        <div className="mealprep-independence-inner">
          <div className="mealprep-home-icon" aria-hidden="true">
            <FontAwesomeIcon icon={faHouse} className="" />
            <FontAwesomeIcon className="mealprep-home-heart" icon={faHeart} />
          </div>
          <div className="mealprep-independence-copy">
            <h2 id="mealprep-independence-title">Supporting Independence<br />and Comfort at Home</h2>
            <p>Good meals are an important part of daily life. Our meal preparation services help seniors maintain familiar routines, enjoy meals at home, and receive assistance with everyday tasks while supporting their independence.</p>
          </div>
          <img src={mealImage} alt="Caregiver serving a meal to a senior at home" />
        </div>
      </section>
    </main>
  )
}

export default Mealprepcare
