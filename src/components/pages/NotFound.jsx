import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "../confirm.css";

function NotFound() {
  return (
    <div>
      <Helmet>
        <title>Page Not Found | Mercy Manor Health Care</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <section id="thanks-section">
        <div className="container">
          <div className="thanks-inner">
            <h1>Sorry, we can’t find that page</h1>
            <h2>The page may have moved or the address may be mistyped. Try one of these instead:</h2>
            <div className="visit-button-wrap">
              <Link to="/" className="all-button visit-button">Home</Link>{" "}
              <Link to="/services" className="all-button visit-button">Our Services</Link>{" "}
              <Link to="/contact" className="all-button visit-button">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default NotFound;
