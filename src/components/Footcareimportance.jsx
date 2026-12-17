import "./Footcareimportance.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faPersonWalking, faHouse, faUserNurse, faGraduationCap, faHandsBubbles, faCertificate } from "@fortawesome/free-solid-svg-icons";

const points = [
  { icon: faShieldHalved, title: "Prevent problems", text: "Helps head off foot problems and infections before they start." },
  { icon: faPersonWalking, title: "Stay comfortable & mobile", text: "Comfortable feet make every step — and every day — easier." },
  { icon: faHouse, title: "Support independence", text: "Healthy feet help seniors keep living life on their own terms." },
];

function Footcareimportance() {
  return (
    <section id="footcare-importance">
      <div className="container">
        <h2 className="footcare-page-intro-heading">In-Home Foot Care for Seniors in Surrey and the Fraser Valley</h2>
        <p className="footcare-page-intro">
          Getting to a foot clinic can be hard for seniors, people with diabetes and anyone with
          limited mobility. Mercy Manor’s mobile foot care nurses come to you, at home, in a care
          home or in assisted living, across Surrey, Abbotsford, Chilliwack and Agassiz, BC. Each
          visit includes a foot health assessment, nail and skin care, and advice to help prevent
          pain, infection and falls.
        </p>
      </div>
      <div className="footcare-provider">
        <div className="container footcare-provider-inner">
          <div className="footcare-provider-badge" aria-hidden="true">
            <FontAwesomeIcon icon={faUserNurse} className="footcare-provider-badge-icon" />
          </div>
          <div className="footcare-provider-body">
            <p className="footcare-provider-kicker">Your nurse</p>
            <h2 className="footcare-provider-heading">Who provides your foot care</h2>
            <p className="footcare-provider-credential">
              <FontAwesomeIcon icon={faCertificate} className="footcare-provider-credential-icon" />
              RN with Foot Care Certification
            </p>
            <p className="footcare-provider-text">
              All mobile foot care visits are provided by a Registered Nurse (RN) with foot care
              certification. Our nurse follows infection-control standards and sterilise all
              instruments between clients.
            </p>
            <ul className="footcare-provider-points">
              <li><FontAwesomeIcon icon={faUserNurse} className="footcare-provider-point-icon" /> Registered Nurse (RN)</li>
              <li><FontAwesomeIcon icon={faGraduationCap} className="footcare-provider-point-icon" /> Foot care certified</li>
              <li><FontAwesomeIcon icon={faHandsBubbles} className="footcare-provider-point-icon" /> Sterilised instruments</li>
            </ul>
          </div>
        </div>
      </div>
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
