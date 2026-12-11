import React from 'react'
import { Link } from 'react-router-dom'
import "./ChilliwackMoreInfo.css"

function ChilliwackMoreInfo() {
  return (
    <section className="chilli-info-section">
      <div className="container">
        <div className="chilli-info-grid">

          <div className="chilli-info-card">
            <h2 className="chilli-info-title">Senior Home Care in Chilliwack, BC</h2>
            <p className="allp chilli-info-text">Our senior home care services in Chilliwack are designed to help older adults maintain independence while receiving the support they need at home. Mercy Manor provides personalized in-home senior care, including assistance with daily activities, companionship, personal care, meal preparation and other supportive services. Mercy Manor provides compassionate senior home care in Chilliwack, BC, helping older adults live safely and comfortably in their own homes. Our caregivers offer personalized support with daily activities, personal care, companionship, meal preparation, homemaking, mobility assistance, and other everyday needs. We work closely with seniors and their families to provide dependable care that respects each person's preferences, routines, and level of independence. Not sure what kind of help you need? Read our guide to <Link to="/what-home-care-services-are-available-for-seniors-in-chilliwack">the home care services available for seniors in Chilliwack</Link>.</p>
          </div>

          <div className="chilli-info-card">
            <h2 className="chilli-info-title">Private Home Care in Chilliwack</h2>
            <p className="allp chilli-info-text">Families looking for private home care in Chilliwack can choose personalized support based on their loved one's needs and schedule. Our private home care in Chilliwack provides personalized, one-on-one support based on the individual needs of each senior and family. Whether your loved one needs assistance for a few hours a day or ongoing in-home support, Mercy Manor can help with personal care, companion care, meal preparation, homemaking, dementia support, and daily activities. Our goal is to make receiving care at home comfortable, respectful, and convenient for seniors and their families.</p>
          </div>

          <div className="chilli-info-card">
            <h2 className="chilli-info-title">Compassionate Elder Care in Chilliwack</h2>
            <p className="allp chilli-info-text">Mercy Manor's elder care services in Chilliwack bring compassionate elderly care and senior care to families caring for aging loved ones. We work closely with each family to support older adults with the dignity, comfort and independence they deserve at home. Our caregivers treat every senior with dignity, patience, and respect while helping with everyday activities such as personal care, companionship, meal preparation, light housekeeping, mobility, and other daily needs. Whether your loved one needs occasional assistance or ongoing elderly care at home in Chilliwack, we work with families to provide dependable, personalized support that promotes comfort, safety, and independence. Learn more about <Link to="/how-in-home-senior-care-helps-chilliwack-families">how in-home senior care helps Chilliwack families</Link>.</p>
          </div>

          <div className="chilli-info-card">
            <h2 className="chilli-info-title">Home Care After Hospital Discharge in Chilliwack</h2>
            <p className="allp chilli-info-text">Returning home after a hospital stay can be challenging for seniors and their families. Mercy Manor provides home care after hospital discharge in Chilliwack to help seniors transition safely and comfortably back home. Our caregivers can assist with personal care, mobility, meal preparation, medication reminders, companionship, homemaking, and daily routines while your loved one recovers. With personalized in-home care in Chilliwack, we help families feel confident that their loved one has the support they need during the recovery period.</p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ChilliwackMoreInfo
