import React from 'react'
import { Link } from 'react-router-dom';
import "./blogcon.css"
import dementiacare from '../assets/dementiacare.webp';
import psc from '../assets/psc.webp';
import companioncare2 from '../assets/companioncare2.webp';
import chefmealprep from '../assets/chefmealprep.webp';
import comcare from '../assets/companioncare.webp';
import walking from '../assets/walking.webp';
import ser2 from '../assets/ser2.jpg';
import whyus from '../assets/whyus.png';
import support from '../assets/support.webp';
import house from '../assets/outing.webp';
import surgery from '../assets/surgery.webp';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhoneVolume } from '@fortawesome/free-solid-svg-icons';
function Blogcon() {
  return (
    <div>
      <section id='blog-section'>
        <div className="container">
          <div className="blog-outer">
            <div className="row blog-inner">

              <div className="col-12 left-blog-content">

                <div className="main-blog">

                  <div className="blog-image">
                    <img src={support} alt="Mercy Manor caregiver supporting the seniors community" />
                  </div>

                  <div className='blog-content'>
                    <h2>Senior Community Services: Helping Seniors Stay Connected, Independent and Supported</h2>

                    <p className='allp'>Growing older should not mean feeling alone or giving up the comfort of home. Discover how senior community services help older adults in Surrey, Abbotsford, Chilliwack, and Agassiz stay connected, independent, and supported with compassionate in-home care.
                    </p>
                    <Link to="/senior-community-services">
                      Read More...
                    </Link>

                    <span className='blog-date'>01-09-2026</span>
                  </div>

                </div>

                <div className="main-blog">

                  <div className="blog-image">
                    <img src={house} alt="Home care services in Chilliwack, BC" />
                  </div>

                  <div className='blog-content'>
                    <h2>What Home Care Services Are Available for Seniors in Chilliwack?</h2>

                    <p className='allp'>Many families in Chilliwack want their loved ones to remain at home, surrounded by familiar people, belongings, and routines. Discover how personalized in-home care, private home care, and 24 hour home care services can help seniors stay comfortable, safe, and independent.
                    </p>
                    <Link to="/what-home-care-services-are-available-for-seniors-in-chilliwack">
                      Read More...
                    </Link>

                    <span className='blog-date'>20-08-2026</span>
                  </div>

                </div>

                <div className="main-blog">

                  <div className="blog-image">
                    <img src={whyus} alt="Compassionate senior care services in Chilliwack, BC" />
                  </div>

                  <div className='blog-content'>
                    <h2>How Can In-Home Senior Care Help Your Family in Chilliwack?</h2>

                    <p className='allp'>Choosing the right care for an aging parent or loved one is one of the most important decisions a family can make. Discover how personalized companion care, personal care, meal preparation, and dementia support help seniors in Chilliwack live safely and comfortably at home.
                    </p>
                    <Link to="/how-in-home-senior-care-helps-chilliwack-families">
                      Read More...
                    </Link>

                    <span className='blog-date'>15-08-2026</span>
                  </div>

                </div>

                <div className="main-blog">

                  <div className="blog-image">
                    <img src={surgery} alt="Home care after hospital discharge for seniors" />
                  </div>

                  <div className='blog-content'>
                    <h2>Home Care After Hospital Discharge: Supporting Seniors at Home</h2>

                    <p className='allp'>Returning home after a hospital stay can be a major transition. Discover how compassionate home care in Surrey, Abbotsford, Chilliwack, and Agassiz helps seniors recover safely and comfortably at home.
                    </p>
                    <Link to="/home-care-after-hospital-discharge">
                      Read More...
                    </Link>

                    <span className='blog-date'>28-07-2026</span>
                  </div>

                </div>

                <div className="main-blog">

                  <div className="blog-image">
                    <img src={companioncare2} alt="Caregiver providing companion care to a senior at home" />
                  </div>

                  <div className='blog-content'>
                    <h2>Senior Safety Tips for Living Independently at Home
                    </h2>

                    <p className='allp'>Many seniors wish to remain in the comfort of their own homes as they age. Living independently allows older adults to maintain their routines, stay connected to their communities, and enjoy the familiarity of their surroundings. However, maintaining a safe home environment becomes increasingly important as health, mobility, and daily needs change over time.
                      By taking a few proactive steps, seniors and their families can help reduce risks and create a safer living environment.


                    </p>
                    <Link to="/senior-safety-tips-for-living-independently-at-home">
                      Read More...
                    </Link>


                    <span className='blog-date'>15-06-2026</span>
                  </div>



                </div>

                <div className="main-blog">

                  <div className="blog-image">
                    <img src={psc} alt="Personal support care assisting a senior during recovery at home" />
                  </div>

                  <div className='blog-content'>
                    <h2>Recovering at Home After Surgery: How Mercy Manor Home Care Can Help
                    </h2>

                    <p className='allp'>As seniors age, preparing healthy meals can become more challenging. Meal preparation services help older adults maintain their health, independence, and quality of life while continuing to live comfortably at home.

                    </p>
                    <Link to="/recovering-at-home-after-surgery-how-mercy-manor-home-care-can-help">
                      Read More...
                    </Link>


                    <span className='blog-date'>02-05-2026</span>
                  </div>



                </div>


                {/* 1-blog */}
                <div className="main-blog">

                  <div className="blog-image">
                    <img src={chefmealprep} alt="Chef preparing a nutritious meal for a senior" />
                  </div>

                  <div className='blog-content'>
                    <h2>The Benefits of Meal Preparation Services for Seniors
                    </h2>

                    <p className='allp'>As seniors age, preparing healthy meals can become more challenging. Meal preparation services help older adults maintain their health, independence, and quality of life while continuing to live comfortably at home.

                    </p>
                    <Link to="/the-benefits-of-meal-preparation-services-for-seniors">
                      Read More...
                    </Link>


                    <span className='blog-date'>21-04-2026</span>
                  </div>



                </div>

                {/* 1-blog */}
                <div className="main-blog">

                  <div className="blog-image">
                    <img src={comcare} alt="Common mistakes dementia caregivers should avoid when caring for seniors with dementia" />
                  </div>

                  <div className='blog-content'>
                    <h2>10 Things to Never Do as a Dementia Caregiver
                    </h2>

                    <p className='allp'>Caring for someone living with dementia requires patience, compassion, and understanding.
                      Small changes in how we communicate and respond can make a significant difference in their
                      comfort and wellbeing. Here are 10 important things to avoid as a dementia caregiver:

                    </p>
                    <Link to="/things-never-to-do-as-a-dementia-caregiver">
                      Read More...
                    </Link>


                    <span className='blog-date'>05-03-2026</span>
                  </div>



                </div>

                {/* 2-blog */}
                <div className="main-blog">

                  <div className="blog-image">
                    <img src={dementiacare} alt="Caregiver supporting a person living with dementia" />
                  </div>

                  <div className='blog-content'>
                    <h2>How to De-Escalate Dementia Anger in the First 10 Seconds
                    </h2>

                    <p className='allp'>Caring for a loved one with dementia can be deeply meaningful—and incredibly challenging. When anger or agitation rises, it can feel sudden and overwhelming. The truth is, you may not always be able to stop a dementia-related outburst.

                    </p>
                    <Link to="/how-to-de-escalate-dementia-anger">
                      Read More...
                    </Link>

                    <span className='blog-date'>28-02-2026</span>
                  </div>





                </div>

                {/* 3-blog */}
                <div className="main-blog">

                  <div className="blog-image">
                    <img src={walking} alt="Senior walking with support at home" />
                  </div>

                  <div className='blog-content'>
                    <h2>Sundowning in Dementia: What It Is and How to Respond</h2>

                    <p className='allp'>Sundowning is real — and it can feel terrifying if you don’t know what’s happening.
                      If you care for a loved one with dementia, you may notice that late in the afternoon or evening, something changes. The person who seemed relatively calm earlier in the day may suddenly become confused, anxious, restless, or agitated.
                    </p>
                    <Link to="/sun-downing-in-dementia">
                      Read More...
                    </Link>

                    <span className='blog-date'>17-02-2026</span>
                  </div>





                </div>

              </div>



              <div className="numbering">
                <ul>
                  <li>
                    <button type="button">1</button>
                  </li>
                  <li>
                    <button type="button">2</button>
                  </li>
                  <li>
                    <button type="button">3</button>
                  </li>
                  <li>
                    <button type="button">4</button>
                  </li>
                </ul>
              </div>


            </div>


          </div>
        </div>
      </section>
    </div>
  )
}

export default Blogcon
