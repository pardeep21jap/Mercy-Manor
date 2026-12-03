import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Footcaresteps.css"

const ACCESS_KEY = "4869023d-f558-405f-9db7-c877e2d3ab4b"; // Web3Forms
const CITIES = ["Surrey", "Abbotsford", "Chilliwack", "Agassiz", "Other"];
const initialForm = { fullName: "", phone: "", email: "", city: "Surrey", message: "" };

const steps = [
  { num: "01", title: "Get in touch", text: "Call, email or send us a message to tell us about your loved one's needs." },
  { num: "02", title: "We plan the visit", text: "We arrange a time that works and tailor care to the person." },
  { num: "03", title: "Care at home", text: "Our foot care nurse visits and provides gentle, attentive foot care." },
];

function Footcaresteps() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const digitsOnlyPhone = form.phone.replace(/\D/g, "");
    if (digitsOnlyPhone.length !== 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    const data = {
      access_key: ACCESS_KEY,
      subject: "New Foot Care Booking Request",
      from_name: "Mercy Manor Website",
      form_name: "Foot_Care_Booking",
      full_name: form.fullName,
      phone: digitsOnlyPhone,
      email: form.email,
      city: form.city,
      message: form.message || "None provided",
    };

    setSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (json.success) {
        window.gtag?.("event", "form_submit", {
          event_category: "lead",
          event_label: "Foot_Care_Booking",
          form_name: "Foot_Care_Booking",
        });
        setForm(initialForm);
        navigate("/thanks");
      } else {
        alert("Something went wrong sending your request. Please try again or call us at 604-613-1246.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong sending your request. Please try again or call us at 604-613-1246.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="footcare-steps">
      <div className="container">
        <div className="footcare-steps-inner">
          <div className="footcare-steps-left">
            <p className="footcare-steps-kicker">Getting started</p>
            <h2 className="footcare-steps-heading">Simple, from first call to first visit</h2>

            <div className="footcare-steps-grid">
              {steps.map(({ num, title, text }) => (
                <div className="footcare-steps-card" key={num}>
                  <span className="footcare-steps-num" aria-hidden="true">{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="footcare-form" onSubmit={handleSubmit}>
            <h3 className="footcare-form-title">Book Your Foot Care Service</h3>
            <p className="footcare-form-intro">Tell us a little about your loved one and we'll be in touch.</p>

            <label htmlFor="fc-name">Full name</label>
            <input id="fc-name" name="fullName" type="text" autoComplete="name" required
              value={form.fullName} onChange={handleChange} />

            <label htmlFor="fc-phone">Phone</label>
            <input id="fc-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required
              value={form.phone} onChange={handleChange} />

            <label htmlFor="fc-email">Email</label>
            <input id="fc-email" name="email" type="email" autoComplete="email" required
              value={form.email} onChange={handleChange} />

            <label htmlFor="fc-city">City</label>
            <select id="fc-city" name="city" value={form.city} onChange={handleChange}>
              {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>

            <label htmlFor="fc-message">How can we help?</label>
            <textarea id="fc-message" name="message" rows="4"
              value={form.message} onChange={handleChange} />

            <button type="submit" className="footcare-form-button" disabled={submitting}>
              {submitting ? "Sending..." : "Request a Visit"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Footcaresteps
