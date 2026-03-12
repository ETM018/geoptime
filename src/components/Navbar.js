import React, { useState } from 'react';
import { FaBars, FaTimes, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/dashboard" className="logo-link">
          <img src="/Logo horizontal.svg" alt="Geoptime" className="nav-logo" />
        </Link>
        
        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/solution" className="nav-links-a">Notre solution</Link>
          <Link to="/about" className="nav-links-a">Qui sommes-nous</Link>
          <Link to="/pricing" className="nav-links-a">Tarifs</Link>
          <Link to="/tutorials" className="nav-links-a">Tutoriels</Link>
          <Link to="/contact" className="nav-links-a">Contact</Link>
        </div>

        {/* Actions */}
        <div className="nav-actions">
          <Link to="/signup" className="btn-primary">Essai gratuit</Link>
          <Link to="/login" className="btn-outline">Se connecter</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="nav-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <Link to="/solution" className="mobile-nav-link">Notre solution</Link>
        <Link to="/about" className="mobile-nav-link">Qui sommes-nous</Link>
        <Link to="/pricing" className="mobile-nav-link">Tarifs</Link>
        <Link to="/tutorials" className="mobile-nav-link">Tutoriels</Link>
        <Link to="/contact" className="mobile-nav-link">Contact</Link>
        <div className="mobile-nav-actions">
          <Link to="/signup" className="btn-primary">Essai gratuit</Link>
          <Link to="/login" className="btn-outline">Se connecter</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
