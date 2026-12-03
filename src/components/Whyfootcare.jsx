import "./Whyfootcare.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faHandHoldingHeart } from "@fortawesome/free-solid-svg-icons";

const reasons = [
  { title: "We Come to You", text: "Our nurses visit you at home, in a retirement residence or care facility, wherever you're most comfortable." },
  { title: "No Need to Travel or Wait", text: "Skip the drive, the parking and the waiting room. Care happens on your schedule, in your own space." },
  { title: "Professional Nursing Assessment & Treatment", text: "Every visit is led by trained nurses who assess nails, skin and circulation before providing treatment." },
  { title: "Personalized, One-on-One Care", text: "Each appointment is focused entirely on you, with care tailored to your health needs and comfort." },
  { title: "Safe, Hygienic & Convenient", text: "We follow strict infection-control practices and use sterilized instruments for every client." },
  { title: "Ideal for All Ages & Lifestyles", text: "From seniors and people living with diabetes to anyone with limited mobility, our care adapts to you." },
];

function Whyfootcare() {
  return (
    <section id="why-footcare">
      <div className="container">
        <h2 className="all-heading cen-heading">Why Choose Mercy Manor for Mobile Foot Care?</h2>

        <div className="why-footcare-grid">
          {reasons.map(({ title, text }) => (
            <div className="why-footcare-item" key={title}>
              <FontAwesomeIcon icon={faCircleCheck} className="why-footcare-check" />
              <div>
                <h3>{title}</h3>
                <p className="allp">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="why-footcare-goal">
          <div className="why-footcare-goal-icon" aria-hidden="true">
            <FontAwesomeIcon icon={faHandHoldingHeart} className="why-footcare-goal-svg" />
          </div>
          <p className="allp why-footcare-goal-text">
            Our goal is to help you maintain healthy, comfortable feet while reducing pain and
            preventing complications, so you can stay active and independent at home.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Whyfootcare
