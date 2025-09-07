import React, { useEffect, useRef, useState } from "react";
import { User, Mail, Phone } from "lucide-react";
import "./ContactForm.css";

const ContactForm = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1, rootMargin: "-50px" }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="contact-section">
      <div className={`contact-header ${isVisible ? "visible" : ""}`}>
        <h2 className="contact-title">Get In Touch</h2>
        <p className="contact-subtitle">
          Ready to partner with us? Let's discuss your wheat distribution needs.
        </p>
      </div>

      <div className={`contact-form-wrapper ${isVisible ? "visible" : ""}`}>
        <div className="contact-form-container">
          <div className="form-grid">
            <div className="form-group">
              <User className="form-icon" />
              <input
                type="text"
                placeholder="Full Name"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <Mail className="form-icon" />
              <input
                type="email"
                placeholder="Email Address"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group full-width">
            <Phone className="form-icon" />
            <input
              type="tel"
              placeholder="Phone Number"
              className="form-input"
            />
          </div>

          <button
            className="submit-button"
            onClick={() =>
              alert("Thank you for your interest! We will contact you soon.")
            }
          >
            Send Message
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
