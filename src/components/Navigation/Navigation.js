import React from 'react';
import { Wheat } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="nav-bar">
      <div className="nav-container">
        <div className="nav-logo">
          <Wheat className="nav-icon" />
          <span className="nav-title">WheatFlow</span>
        </div>
        <div className="nav-links">
          {['Home', 'Products', 'Services', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
