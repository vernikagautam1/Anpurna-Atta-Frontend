import React, { useEffect, useRef, useState } from 'react';
import { Truck, Shield, Users } from 'lucide-react';
import './FeaturesSection.css';

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1, rootMargin: '-50px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Truck className="feature-icon" />,
      title: 'Fast Delivery',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.',
    },
    {
      icon: <Shield className="feature-icon" />,
      title: 'Quality Assured',
      desc: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    },
    {
      icon: <Users className="feature-icon" />,
      title: 'Expert Team',
      desc: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.',
    },
  ];

  return (
    <section id="features" ref={sectionRef} className="features-section">
      <div className={`features-header ${isVisible ? 'visible' : ''}`}>
        <h2 className="features-title">Why Choose Us</h2>
        <p className="features-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
      <div className="features-grid">
        {features.map((feature, i) => (
          <div
            key={i}
            className={`feature-card ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: `${i * 200}ms` }}
          >
            {feature.icon}
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-desc">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
