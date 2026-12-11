import { Link } from 'react-router-dom'
import './LocationCare.css'

// City-specific service write-ups for the location pages, one row per service.
// Each item: { title, text, to, linkText }
function LocationCare({ items }) {
  return (
    <section className="loc-care">
      {items.map(({ title, text, to, linkText }) => {
        // Keep the arrow on the same line as the last word of the link.
        const split = linkText.lastIndexOf(' ') + 1
        return (
          <div className="loc-care__inner" key={to}>
            <h2 className="loc-care__title">{title}</h2>
            <div className="loc-care__body">
              <p className="loc-care__text">{text}</p>
              <Link to={to} className="loc-care__link">
                {linkText.slice(0, split)}
                <span className="loc-care__nowrap">
                  {linkText.slice(split)} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default LocationCare
