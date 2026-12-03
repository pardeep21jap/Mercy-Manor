import "./Footcareimportance.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faPersonWalking, faHouse } from "@fortawesome/free-solid-svg-icons";

const points = [
  { icon: faShieldHalved, title: "Prevent problems", text: "Helps head off foot problems and infections before they start." },
  { icon: faPersonWalking, title: "Stay comfortable & mobile", text: "Comfortable feet make every step — and every day — easier." },
  { icon: faHouse, title: "Support independence", text: "Healthy feet help seniors keep living life on their own terms." },
];

function Footcareimportance() {
  return (
    <section id="footcare-importance">
      <div className="container">
        <div className="footcare-importance-inner">
          <div className="footcare-importance-intro">
            <p className="footcare-importance-kicker">Why it matters</p>
            <h2 className="footcare-importance-heading">Why is foot care important as we age?</h2>
            <p className="footcare-importance-lead">
              As we age, caring for our feet becomes harder — skin and nails change, and reaching
              down isn't as easy as it used to be. Regular foot care helps prevent discomfort,
              supports mobility and promotes overall well-being.
            </p>
          </div>

          <div className="footcare-importance-cards">
            {points.map(({ icon, title, text }) => (
              <div className="footcare-importance-card" key={title}>
                <FontAwesomeIcon icon={icon} className="footcare-importance-icon" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Footcareimportance
