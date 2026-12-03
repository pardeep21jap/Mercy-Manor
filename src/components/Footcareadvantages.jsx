import "./Footcareadvantages.css"
import benefitsImg from "../assets/footcare-benefits.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faPersonWalking, faPersonHiking, faHeart } from "@fortawesome/free-solid-svg-icons";

const benefits = [
  { icon: faShieldHalved, title: "Prevent Pain & Infections", text: "Proper nail and skin care stops small problems like ingrown nails and cracked heels from turning into painful infections." },
  { icon: faPersonWalking, title: "Improve Mobility & Balance", text: "Comfortable, well-cared-for feet make walking easier and help reduce the risk of falls." },
  { icon: faPersonHiking, title: "Stay Active & Do What You Love", text: "Pain-free feet keep you moving, from daily walks and errands to the hobbies you enjoy." },
  { icon: faHeart, title: "Better Overall Health & Well-Being", text: "Regular checks catch circulation and diabetic concerns early, supporting your health and peace of mind." },
];

function Footcareadvantages() {
  return (
    <section id="footcare-advantages">
      <div className="container">
        <div className="footcare-advantages-inner">
          <div className="footcare-advantages-media">
            <img src={benefitsImg} alt="Senior resting their feet at home" loading="lazy" />
          </div>

          <div className="footcare-advantages-content">
            <h2 className="footcare-advantages-heading">The Benefits of Regular Foot Care</h2>

            <ul className="footcare-advantages-list">
              {benefits.map(({ icon, title, text }) => (
                <li className="footcare-advantages-item" key={title}>
                  <div className="footcare-advantages-icon" aria-hidden="true">
                    <FontAwesomeIcon icon={icon} className="footcare-advantages-svg" />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Footcareadvantages
