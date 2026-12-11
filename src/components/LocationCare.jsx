import { Link } from 'react-router-dom'
import './LocationCare.css'

// Keeps the arrow on the same line as the last word of the link.
function CareLink({ to, text }) {
  const split = text.lastIndexOf(' ') + 1
  return (
    <Link to={to} className="loc-care__link">
      {text.slice(0, split)}
      <span className="loc-care__nowrap">
        {text.slice(split)} <span aria-hidden="true">→</span>
      </span>
    </Link>
  )
}

// City-specific write-ups for the location pages, one row per topic.
// Each item: { title, text, to, linkText } (to and linkText are optional)
function LocationCare({ items }) {
  return (
    <section className="loc-care">
      {items.map(({ title, text, to, linkText }) => (
        <div className="loc-care__inner" key={title}>
          <h2 className="loc-care__title">{title}</h2>
          <div className="loc-care__body">
            <p className="loc-care__text">{text}</p>
            {to && <CareLink to={to} text={linkText} />}
          </div>
        </div>
      ))}
    </section>
  )
}

export default LocationCare
