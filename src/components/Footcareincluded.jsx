import "./Footcareincluded.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScissors, faBacterium, faBandage, faShoePrints, faHandSparkles,
  faSpa, faHeartPulse, faMagnifyingGlass, faBookOpen
} from "@fortawesome/free-solid-svg-icons";

const footCareServices = [
  { icon: faScissors, title: "Thick Nail Treatment", text: "Safe trimming and reduction of thickened nails to relieve pressure and make walking more comfortable." },
  { icon: faBacterium, title: "Fungal Nail Treatment", text: "Effective, gentle care for fungal nails to help restore healthier, clearer nails over time." },
  { icon: faBandage, title: "Ingrown Nail Treatment", text: "Careful treatment of ingrown nails to relieve pain and discomfort and lower the risk of infection." },
  { icon: faShoePrints, title: "Corn & Callus Treatment", text: "Gentle removal of corns and calluses to ease pressure points and improve everyday comfort." },
  { icon: faHandSparkles, title: "Dead Skin Removal", text: "Smoothing away tough, dry skin on the heels and soles to prevent cracking and soreness." },
  { icon: faSpa, title: "Skin Exfoliation", text: "Soothing exfoliation that leaves skin soft, healthy and refreshed." },
  { icon: faHeartPulse, title: "Diabetic Foot Care", text: "Risk assessment and preventative care to protect sensitive feet and catch problems early." },
  { icon: faMagnifyingGlass, title: "Foot Health Assessment", text: "A thorough check of nails, skin and circulation, with any concerns shared with you and your family." },
  { icon: faBookOpen, title: "Foot Care Education", text: "Practical tips for daily foot hygiene, footwear and keeping feet healthy between visits." },
];

function Footcareincluded() {
  return (
    <section id="service-included" className="footcare-included">
      <div className="container">
        <div className="footcare-included-header">
          <div>
            <p className="footcare-included-kicker">Our Services</p>
            <h2 className="footcare-included-heading">Our In-Home Foot Care Services Include</h2>
          </div>
          <p className="footcare-included-intro">
            Our caring team provides personalized foot care services, tailored to each
            person's needs and comfort. All treatments are performed by qualified nurses
            with foot care training.
          </p>
        </div>

        <div className="footcare-included-grid">
          {footCareServices.map(({ icon, title, text }) => (
            <div className="footcare-included-card" key={title}>
              <div className="footcare-included-icon" aria-hidden="true">
                <FontAwesomeIcon icon={icon} className="footcare-included-icon-svg" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Footcareincluded
