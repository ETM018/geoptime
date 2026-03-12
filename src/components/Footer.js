import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/Logo horizontal.svg" alt="Geoptime" className="footer-logo-img" />
            </div>
            <p className="footer-description">
              Geoptime optimise vos tournées pour réduire vos coûts, 
              votre temps de trajet et votre impact environnemental.
            </p>
            <div className="social-links">
              <a href="https://facebook.com/geoptime" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaFacebook />
              </a>
              <a href="https://twitter.com/geoptime" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaTwitter />
              </a>
              <a href="https://linkedin.com/company/geoptime" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
              </a>
              <a href="https://instagram.com/geoptime" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>En savoir plus</h3>
            <ul className="footer-links">
              <li><Link to="/about">À propos</Link></li>
              <li><Link to="/features">Fonctionnalités</Link></li>
              <li><Link to="/pricing">Tarification</Link></li>
              <li><Link to="/testimonials">Témoignages</Link></li>
            </ul>
          </div>

          {/* Documentation */}
          <div className="footer-section">
            <h3>Documentation</h3>
            <ul className="footer-links">
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/demo">Démo</Link></li>
              <li><Link to="/support">Support</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact</h3>
            <div className="contact-info">
              <div className="contact-item">
                <FaMapMarkerAlt />
                <span>123 Avenue des Champs-Élysées<br />75008 Paris</span>
              </div>
              <div className="contact-item">
                <FaPhone />
                <span>+33 1 42 68 90 00</span>
              </div>
              <div className="contact-item">
                <FaEnvelope />
                <span>contact@geoptime.fr</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 Geoptime. Tous droits réservés.</p>
            </div>
            <div className="footer-cta">
              <Link to="/contact" className="btn-outline">Nous contacter</Link>
              <Link to="/support" className="btn-primary">Support assistante</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
