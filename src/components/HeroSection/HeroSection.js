import React, { useEffect, useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
// import "./HeroSection.css";
import "../HeroSection/HeroSection.css";

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) =>
      setMousePosition({ x: e.clientX, y: e.clientY });

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.5}px)`,
  };

  const floatingStyle = {
    transform: `translate(${mousePosition.x * 0.02}px, ${
      mousePosition.y * 0.02
    }px)`,
  };

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="hero-overlay" style={parallaxStyle}></div>
      <div className="hero-bg" style={parallaxStyle}></div>

      <div className="hero-particles">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-content" style={floatingStyle}>
        <h1 className="hero-title">Premium Wheat</h1>
        <h2 className="hero-subtitle">Distribution Excellence</h2>
        <p className="hero-description">
          Delivering quality grains with precision, reliability, and innovation
          across the globe
        </p>
        <button className="hero-button">Discover Our Story</button>
      </div>

      <div className="scroll-indicator">
        <ChevronDown className="scroll-icon" />
      </div>
    </section>
  );
};

export default HeroSection;
