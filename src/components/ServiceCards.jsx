import { Link } from 'react-router-dom'
import ServiceIcon from './ServiceIcon'
import './Abbotsfordservices.css'

// Icon cards for a group of services. Each item: { title, text, icon, to }
function ServiceCards({ services }) {
  return (
    <div className={`abb-svc__grid${services.length === 3 ? ' abb-svc__grid--three' : ''}`}>
      {services.map((s) => (
        <div className="abb-svc-card" key={s.title}>
          <span className="abb-svc-card__badge">
            <ServiceIcon name={s.icon} className="abb-svc-card__icon" />
          </span>
          <h3 className="abb-svc-card__title">{s.title}</h3>
          <p className="abb-svc-card__text">{s.text}</p>
          <Link to={s.to} className="abb-svc-card__link">
            Learn more
            <span className="visually-hidden"> about {s.title}</span>
            <ServiceIcon name="arrow" className="abb-svc__arrow" />
          </Link>
        </div>
      ))}
    </div>
  )
}

export default ServiceCards
