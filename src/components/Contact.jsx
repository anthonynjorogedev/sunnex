
import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  CheckCircle2,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;

    const timer = setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [submitted]);

  function handleSubmit(event) {
    event.preventDefault();

    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <span className="contact-eyebrow">LET'S TALK ENERGY</span>

        <h2>
          Ready to make the
          <br />
          <span>switch to smarter energy?</span>
        </h2>

        <p>
          Tell us what you need. Our team will help you explore
          the right solar solution for your home or business.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-details">
          <span className="contact-details-label">GET IN TOUCH</span>

          <h3>
            Let's build a
            <br />
            brighter future.
          </h3>

          <p>
            Have a question or planning a solar installation?
            We'd love to hear from you.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <span className="contact-icon"><Mail /></span>
              <div>
                <small>EMAIL US</small>
                <span>hello@sunnex.co.ke</span>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="contact-icon"><Phone /></span>
              <div>
                <small>CALL US</small>
                <span>+254 700 000 000</span>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="contact-icon"><MapPin /></span>
              <div>
                <small>OUR LOCATION</small>
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading">
            <h3>Request a consultation</h3>
            <p>Fill in your details and tell us how we can help.</p>
          </div>

          <div className="contact-fields">
            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-phone">Phone number</label>
              <input
                id="contact-phone"
                type="tel"
                placeholder="+254 7XX XXX XXX"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-service">Service interested in</label>
              <select id="contact-service" defaultValue="" required>
                <option value="" disabled>Select a service</option>
                <option>Residential Solar</option>
                <option>Commercial Solar</option>
                <option>Battery Storage</option>
                <option>Other Enquiry</option>
              </select>
            </div>

            <div className="contact-field contact-message-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                rows="4"
                placeholder="Tell us about your energy needs..."
                required
              />
            </div>
          </div>

          <button type="submit" className="contact-submit">
            Send Enquiry <Send size={17} />
          </button>

          {submitted && (
            <p className="contact-success" role="status">
              <CheckCircle2 size={18} />
              Thank you! Your enquiry has been submitted successfully.
            </p>
          )}

          <span className="contact-form-note">
            We'll be in touch to discuss your energy needs.
          </span>
        </form>
      </div>
    </section>
  );
}

export default Contact;
