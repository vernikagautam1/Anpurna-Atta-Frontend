// import React from 'react';
// import { Wheat } from 'lucide-react';
// import './Footer.css';

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="footer-container">
//         <div className="footer-logo">
//           <Wheat className="footer-icon" />
//           <span className="footer-title">Anpurna</span>
//         </div>
//         <p className="footer-copy">© 2025 WheatFlow Distribution. All rights reserved.</p>
//         <div className="footer-links">
//           {['Privacy Policy', 'Terms of Service', 'Contact'].map((item) => (
//             <a key={item} href="#" className="footer-link">
//               {item}
//             </a>
//           ))}
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import { Wheat, Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      {/* Top CTA strip */}
      <div className="footer-cta">
        <div className="footer-cta-text">
          <h4>Bulk or Retail Enquiries?</h4>
          <p>We’d love to partner with you. Reach out anytime.</p>
        </div>
        <div className="footer-cta-actions">
          <a className="cta-btn" href="tel:+919999999999">
            <Phone /> Call Now
          </a>
          <a className="cta-btn alt" href="mailto:anpurna@example.com">
            <Mail /> Email Us
          </a>
        </div>
      </div>

      {/* Main grid */}
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <Wheat className="footer-icon" />
            <span className="footer-title">Anpurna</span>
          </div>
          <p className="footer-tagline">
            Chakki-fresh atta crafted for soft, flavorful rotis—every time.
          </p>
          <div className="footer-certifications">
            <img
              src="/images/Fssai.png" // <-- place your FSSAI logo in /public/images/
              alt="FSSAI Certified"
              className="fssai-logo"
            />
            <img
              src="/images/Iso.png" // <-- ISO logo image
              alt="ISO Certified"
              className="iso-logo"
            />
          </div>
        </div>
        <nav className="footer-links">
          <h5>Quick Links</h5>
          {/* <a href="/products">Products</a> */}
          <a href="/">Home</a>
          <a href="/products">Shop</a>
          <a href="/contact">Contact</a>
          {/* <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a> */}
        </nav>

        <div className="footer-contact">
          <h5>Contact</h5>
          <p>
            <MapPin /> Ballal Road, Bhawanigarh, Sangrur, Punjab
          </p>
          <p>
            <Phone /> +91 99999 99999
          </p>
          <p>
            <Mail /> anpurna@example.com
          </p>
          <button className="backtop" onClick={backToTop}>
            <ArrowUp /> Back to top
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Anpurna. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
