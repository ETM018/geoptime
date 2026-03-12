import React, { useState } from 'react';
import { FaBars, FaTimes, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const SimpleNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="simple-navbar">
      <div className="simple-nav-container">
        <Link to="/dashboard" className="logo-link">
          <img src="/Logo horizontal.svg" alt="Geoptime" className="simple-nav-logo" />
        </Link>
        
        <div className="simple-nav-menu">
          <Link to="/contact" className="simple-nav-link">Contact</Link>
          <Link to="/faq" className="simple-nav-link">FAQ</Link>
        </div>

        <Link to="/" className="back-link">
          <FaArrowLeft />
          <span>Retour</span>
        </Link>

        <button className="simple-nav-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`simple-mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <Link to="/contact" className="simple-mobile-nav-link">Contact</Link>
        <Link to="/faq" className="simple-mobile-nav-link">FAQ</Link>
        <Link to="/" className="simple-back-link">
          <FaArrowLeft />
          <span>Retour</span>
        </Link>
      </div>
    </nav>
  );
};

export default SimpleNavbar;
