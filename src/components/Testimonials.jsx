import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar, faQuoteLeft } from '@fortawesome/free-solid-svg-icons'
import './Testimonials.css'

// Real client reviews only (copied word for word, with the reviewer's permission or from a
// public review). Add more objects to this list; the layout switches to a grid automatically.
const TESTIMONIALS = [
  {
    quote:
      "Really happy with the service provided by Mercy Manor. My husband and I are both disabled and no longer able to do some things around the house and Jaswinder has been a godsend in helping us get these things done. Don't hesitate to call Mercy Manor if you're a senior in need of help.",
    name: 'Cheryl J.',
    source: 'Google review',
    rating: 5,
  },
]

// Google's four-colour "G" logo.
function GoogleIcon() {
  return (
    <svg className="testimonial-google" viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

function Testimonials() {
  return (
    <section id="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="testimonials-inner">
        <h2 id="testimonials-heading">What Our Clients Say</h2>
        <p className="testimonials-lead">Kind words from the seniors and families we care for.</p>

        <div className={`testimonials-list${TESTIMONIALS.length > 1 ? ' is-grid' : ''}`}>
          {TESTIMONIALS.map((t) => (
            <figure className="testimonial-card" key={t.name}>
              <FontAwesomeIcon icon={faQuoteLeft} className="testimonial-mark" aria-hidden="true" />
              <div className="testimonial-stars" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }, (_, i) => (
                  <FontAwesomeIcon icon={faStar} key={i} className="testimonial-star" aria-hidden="true" />
                ))}
              </div>
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                <span className="testimonial-name">{t.name}</span>
                <span className="testimonial-source">
                  {t.source === 'Google review' && <GoogleIcon />}
                  {t.source}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
