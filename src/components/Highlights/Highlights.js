// src/components/Highlights/Highlights.jsx
import React from "react";
import { Wheat, ShieldCheck, BadgeCheck, Timer, Leaf } from "lucide-react";
import "./Highlights.css";

const Highlights = ({ toggleShopNow }) => {
  return (
    <section className="highlights">
      {/* 4 Steps */}
      <div className="hl-steps">
        <h3>Our 4-Step Advantage</h3>
        <div className="hl-steps-grid">
          <div className="hl-step">
            <Leaf className="hl-step-icon" />
            <h4>Best Selection</h4>
            <p>Sourced from carefully selected wheat lots.</p>
          </div>
          <div className="hl-step">
            <ShieldCheck className="hl-step-icon" />
            <h4>4-Step Cleaning</h4>
            <p>Multiple clean cycles for purity & hygiene.</p>
          </div>
          <div className="hl-step">
            <Wheat className="hl-step-icon" />
            <h4>Traditional Chakki</h4>
            <p>Stone-ground texture for soft, puffed rotis.</p>
          </div>
          <div className="hl-step">
            <BadgeCheck className="hl-step-icon" />
            <h4>Nutrition Lock</h4>
            <p>Careful grinding to retain natural nutrients.</p>
          </div>
        </div>
      </div>
      {/* Badge strip */}
      <div className="hl-badges">
        <div className="hl-badge">
          <ShieldCheck className="hl-icon" />
          <span>0% Maida • 100% Atta</span>
        </div>
        <div className="hl-badge">
          <Wheat className="hl-icon" />
          <span>Chakki Fresh Grinding</span>
        </div>
        <div className="hl-badge">
          <BadgeCheck className="hl-icon" />
          <span>Nutrition Lock</span>
        </div>
        <div className="hl-badge">
          <Timer className="hl-icon" />
          <span>Softer Rotis, Longer</span>
        </div>
      </div>
      {/* CTA banner */}
      <div className="hl-cta">
        <div className="hl-cta-copy">
          <h3>Bring Home Real, Fresh Atta</h3>
          <p>
            Taste the difference — soft rotis, rich aroma, honest ingredients.
          </p>
        </div>
        {/* <a className="hl-cta-btn" href="#products">
          Shop Now
        </a> */}
        <button onClick={toggleShopNow} className="hl-cta-btn">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Highlights;
