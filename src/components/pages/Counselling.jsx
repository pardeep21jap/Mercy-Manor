import React from 'react'
import { Helmet } from 'react-helmet'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faBrain,
  faCloudRain,
  faComments,
  faHandHoldingHeart,
  faHeart,
  faHouseChimneyCrack,
  faScaleBalanced,
  faSignsPost,
  faSpa,
  faStar,
  faLeaf,
  faPeopleGroup,
  faPhone,
  faSeedling,
  faShieldHeart,
  faUser,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import bannerImage from '../../assets/cli-cou.webp'
import './Counselling.css'
import Explore from '../Explore'
import Schema from '../Schema';
import PageSchema from '../PageSchema';

const counsellingServices = [
  {
    icon: faUser,
    title: 'Individual Counselling',
    description: 'Personalized support for anxiety, depression, stress, trauma, anger management, emotional regulation, self-esteem, and personal growth.',
  },
  {
    icon: faPeopleGroup,
    title: 'Couples Counselling',
    description: 'Improve communication, resolve conflicts, rebuild trust, strengthen emotional connection, and develop healthier relationship patterns.',
  },
  {
    icon: faUsers,
    title: 'Family Counselling',
    description: 'Support for families facing communication difficulties, conflict, parenting challenges, changing dynamics, or life transitions.',
  },
]

const concerns = [
  { icon: faCloudRain, text: 'Anxiety and depression' },
  { icon: faComments, text: 'Relationship and communication difficulties' },
  { icon: faSpa, text: 'Stress management and coping strategies' },
  { icon: faHouseChimneyCrack, text: 'Family conflict and changing dynamics' },
  { icon: faHandHoldingHeart, text: 'Trauma-informed emotional support' },
  { icon: faSignsPost, text: 'Life transitions and adjustment challenges' },
  { icon: faScaleBalanced, text: 'Anger management and emotional regulation' },
  { icon: faStar, text: 'Self-esteem and personal growth' },
]

const approaches = [
  {
    icon: faBrain,
    title: 'Cognitive Behavioural Therapy (CBT)',
    description: 'Helps identify unhelpful thought patterns and develop healthier ways of thinking and responding.',
  },
  {
    icon: faHeart,
    title: 'Emotionally Focused Therapy (EFT)',
    description: 'Focuses on emotions and strengthens emotional connection, especially in relationships.',
  },
  {
    icon: faPeopleGroup,
    title: 'Gottman Method Couples Therapy',
    description: 'Uses relationship-focused strategies to improve communication, manage conflict, and deepen understanding.',
  },
  {
    icon: faLeaf,
    title: 'Trauma-Informed Counselling',
    description: 'Emphasizes safety, trust, and empowerment to support recovery from the effects of difficult experiences.',
  },
  {
    icon: faSeedling,
    title: 'Faith-Based Counselling',
    description: 'Offers the option of incorporating faith, spiritual values, and personal beliefs when requested.',
  },
]

function Counselling() {
  return (
    <main className="counselling-page">
      <Helmet>
        <title>Counselling Services | Individual, Couples & Family Support</title>
        <meta name="description" content="Compassionate individual, couples, and family counselling. Explore supportive counselling approaches and connect with Mercy Manor Healthcare." />
        <link rel="canonical" href="https://www.mercymanor.ca/counselling" />
      </Helmet>

      <section className="counselling-hero" aria-labelledby="counselling-title">
        <div className="counselling-hero-inner">
          <div className="counselling-hero-copy">
            <span className="counselling-eyebrow">Counselling Services</span>
            <h1 id="counselling-title">Support for Your Emotional Well-Being</h1>
            <p>At Mercy Manor Healthcare, we understand that emotional well-being is an important part of living a healthy and fulfilling life. Our counselling services offer a supportive, confidential, and non-judgmental space to explore concerns, develop coping strategies, strengthen relationships, and work toward meaningful personal growth.</p>
            <div className="counselling-hero-actions">
              <a className="counselling-button counselling-button--primary" href="#counselling-services">
                Explore Our Services <FontAwesomeIcon icon={faArrowRight} className="" />
              </a>
              <Link className="counselling-button counselling-button--outline" to="/contact">Contact Us</Link>
            </div>
          </div>
          <div className="counselling-hero-image">
            <img src={bannerImage} alt="A client talking openly while a counsellor listens and takes notes" />
          </div>
        </div>
      </section>

      <section className="counselling-services" id="counselling-services" aria-labelledby="counselling-services-title">
        <div className="counselling-content counselling-services-layout">
          <div className="counselling-section-intro">
            <span className="counselling-eyebrow">Our Counselling Services</span>
            <h2 id="counselling-services-title">Individual, Couples &amp; Family Counselling</h2>
            <p>Whether you are experiencing anxiety, depression, stress, relationship challenges, trauma, or a major life transition, you can explore what you are facing and work toward healthier ways of responding.</p>
          </div>
          <div className="counselling-service-list">
            {counsellingServices.map((service) => (
              <article className="counselling-service-item" key={service.title}>
                <span className="counselling-icon-disc" aria-hidden="true">
                  <FontAwesomeIcon icon={service.icon} className="" />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="counselling-concerns" aria-labelledby="counselling-concerns-title">
        <div className="counselling-content counselling-concerns-layout">
          <div className="counselling-concerns-intro">
            <span className="counselling-concerns-icon" aria-hidden="true">
              <FontAwesomeIcon icon={faShieldHeart} className="" />
            </span>
            <div>
              <span className="counselling-eyebrow">Concerns We Can Help With</span>
              <h2 id="counselling-concerns-title">We’re Here for What You’re Facing</h2>
            </div>
          </div>
          <ul className="counselling-concerns-list">
            {concerns.map((concern) => (
              <li key={concern.text}>
                <FontAwesomeIcon icon={concern.icon} className="" aria-hidden="true" />
                <span>{concern.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="counselling-approaches" aria-labelledby="counselling-approaches-title">
        <div className="counselling-content counselling-approaches-layout">
          <div className="counselling-section-intro">
            <span className="counselling-eyebrow">Our Counselling Approaches</span>
            <h2 id="counselling-approaches-title">Evidence-Based. Tailored to You.</h2>
            <p>We recognize that every person, couple, and family has unique experiences and needs. Our counselling approaches are tailored to individual circumstances, preferences, and goals.</p>
          </div>
          <div className="counselling-approach-list">
            {approaches.map((approach) => (
              <article className="counselling-approach-item" key={approach.title}>
                <FontAwesomeIcon icon={approach.icon} className="counselling-approach-icon" aria-hidden="true" />
                <h3>{approach.title}</h3>
                <p>{approach.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="counselling-wellbeing" aria-labelledby="counselling-wellbeing-title">
        <div className="counselling-wellbeing-inner">
          <div className="counselling-wellbeing-copy">
            <span className="counselling-eyebrow">A Personalized Approach</span>
            <h2 id="counselling-wellbeing-title">Your Well-Being Matters</h2>
            <p>At Mercy Manor Healthcare, we believe counselling should reflect each client’s experiences, values, and goals. Our approach emphasizes compassion, respect, collaboration, and practical strategies that support emotional awareness, resilience, and healthier relationships.</p>
            <p><strong>You do not have to navigate life’s challenges alone.</strong><br />Take the first step toward positive change with Mercy Manor Healthcare.</p>
            <Link className="counselling-wellbeing-link" to="/contact">Talk with our team <FontAwesomeIcon icon={faArrowRight} className="" /></Link>
          </div>
        </div>
      </section>

      <Explore />

      <section className="counselling-cta" aria-labelledby="counselling-cta-title">
        <div className="counselling-content counselling-cta-inner">
          <span className="counselling-eyebrow">Start Your Journey</span>
          <h2 id="counselling-cta-title">Ready to Take the First Step?</h2>
          <p>Reach out today to book a confidential counselling session. Our caring team will listen, answer your questions, and help you find the right support.</p>
          <div className="counselling-hero-actions counselling-cta-actions">
            <Link className="counselling-button counselling-button--primary" to="/contact">
              Book a Session <FontAwesomeIcon icon={faArrowRight} className="" />
            </Link>
            <a className="counselling-button counselling-button--outline" href="tel:+16046131246">
              <FontAwesomeIcon icon={faPhone} className="" /> 604-613-1246
            </a>
          </div>
        </div>
      </section>
      <Schema />
      <PageSchema path="/counselling" name="Clinical Counselling Services" breadcrumbName="Counselling"
        description="Confidential individual, couples and family counselling that supports emotional well-being, coping and healthier relationships."
        serviceType={["Individual Counselling", "Couples Counselling", "Family Counselling"]} />
    </main>
  )
}

export default Counselling