import "./Footcarebenefit.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouseUser, faHospital, faDroplet, faWheelchair,
  faPersonRunning, faUserNurse, faShoePrints, faLeaf
} from "@fortawesome/free-solid-svg-icons";

const groups = [
  { icon: faHouseUser, title: "Seniors at Home", text: "Gentle nail and skin care without leaving the comfort of home." },
  { icon: faHospital, title: "Seniors in Long-Term Care Facilities", text: "Regular nursing foot care visits right in their residence." },
  { icon: faDroplet, title: "Individuals with Diabetes", text: "Careful checks and preventative care to protect sensitive feet." },
  { icon: faWheelchair, title: "People with Limited Mobility", text: "Safe, hands-on care for anyone who finds it hard to reach their feet." },
  { icon: faPersonRunning, title: "Athletes & Active Individuals", text: "Relief from calluses, corns and nail problems caused by activity." },
  { icon: faUserNurse, title: "Those on Their Feet All Day", text: "Nurses, retail workers, teachers and others who stand for long hours." },
  { icon: faShoePrints, title: "Anyone Who Wants Healthier Feet", text: "Routine care to keep feet comfortable, clean and pain-free." },
];

function Footcarebenefit() {
  return (
    <section id="footcare-benefit">
      <div className="container">
        <h2 className="all-heading cen-heading">Who Can Benefit?</h2>

        <div className="footcare-benefit-grid">
          {groups.map(({ icon, title, text }) => (
            <div className="footcare-benefit-card" key={title}>
              <div className="footcare-benefit-icon" aria-hidden="true">
                <FontAwesomeIcon icon={icon} className="footcare-benefit-svg" />
              </div>
              <h3>{title}</h3>
              <p className="allp footcare-benefit-text">{text}</p>
            </div>
          ))}
        </div>

        <p className="allp footcare-benefit-tagline">
          <FontAwesomeIcon icon={faLeaf} className="footcare-benefit-leaf" />
          Healthy feet support an active, independent and pain-free life.
        </p>
      </div>
    </section>
  )
}

export default Footcarebenefit
