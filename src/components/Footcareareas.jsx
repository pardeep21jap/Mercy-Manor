import "./Footcareareas.css"
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faArrowRight } from "@fortawesome/free-solid-svg-icons";

const areas = [
  {
    city: "Surrey",
    link: "/home-care-surrey",
    text: "We visit clients across Surrey, including Cloverdale, Newton, Fleetwood, Guildford, Fraser Heights and South Surrey. Our nurses see seniors at home and in Surrey care homes and assisted-living residences.",
  },
  {
    city: "Abbotsford",
    link: "/home-care-abbotsford",
    text: "Our nurses travel throughout Abbotsford, including Clearbrook, Matsqui, Auguston and Abbotsford West. We provide regular nail, corn and callus care and diabetic foot checks at home.",
  },
  {
    city: "Chilliwack",
    link: "/home-care-chilliwack",
    text: "We provide in-home foot care across Chilliwack, including Sardis, Vedder Crossing, Promontory, Yarrow and Rosedale. Book one visit or a regular schedule.",
  },
  {
    city: "Agassiz",
    link: "/home-care-agassiz",
    text: "We serve Agassiz and nearby Harrison Hot Springs and Kent, so clients do not need to travel to a city clinic for foot care.",
  },
];

function Footcareareas() {
  return (
    <section id="footcare-areas">
      <div className="container">
        <div className="footcare-areas-intro">
          <p className="footcare-areas-kicker">Service areas</p>
          <h2 className="footcare-areas-heading">Where we provide mobile foot care</h2>
        </div>

        <div className="footcare-areas-grid">
          {areas.map(({ city, link, text }) => (
            <article className="footcare-areas-card" key={city}>
              <div className="footcare-areas-card-top">
                <span className="footcare-areas-pin" aria-hidden="true">
                  <FontAwesomeIcon icon={faLocationDot} className="footcare-areas-pin-icon" />
                </span>
                <h3>Mobile foot care in {city}, BC</h3>
              </div>
              <p>{text}</p>
              <Link className="footcare-areas-link" to={link}>
                Home care in {city} <FontAwesomeIcon icon={faArrowRight} className="footcare-areas-link-icon" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Footcareareas
