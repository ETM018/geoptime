import React from 'react';
import { FaCheckCircle, FaCar, FaLeaf } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-logo">
              <img src="/Logo horizontal.svg" alt="Geoptime" className="hero-logo-img" />
            </div>
            <div className="hero-banner">
              <span>Essai gratuit 10 jours — Aucune carte requise</span>
            </div>
            <h1 className="hero-title">
              Optimisez vos trajets, <span className="highlight">maximisez vos opportunités</span>
            </h1>
            <p className="hero-subtitle">
              Geoptime calcule des itinéraires efficaces, vous fait gagner du temps et de l'argent, 
              tout en réduisant votre empreinte carbone.
            </p>
            <div className="hero-features">
              <div className="feature-item">
                <FaCheckCircle size={20} color="#0C4497" />
                <span>Planification en moins de 2 minutes</span>
              </div>
              <div className="feature-item">
                <FaCar size={20} color="#0C4497" />
                <span>Compatible tous types de véhicules</span>
              </div>
              <div className="feature-item">
                <FaLeaf size={20} color="#0C4497" />
                <span>Réduction automatique des émissions CO2</span>
              </div>
            </div>
            <div className="hero-cta">
              <Link to="/signup" className="btn-primary btn-large">Commencer l'essai gratuit</Link>
              <Link to="/demo" className="btn-outline btn-large">Voir une démo</Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="phone-mockup">
              <img src="/img 1.png" alt="Geoptime Application Interface" className="hero-main-image"/>
              <div className="route-card">
                <div className="route-header">
                  <span className="route-title">Nouvelle optimisée</span>
                  <span className="co2-badge">—22% CO2</span>
                </div>
                <div className="route-details">
                  <span>12 arrêts • 47 km • 3h29</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Image Section */}
      <section className="image-showcase">
        <div className="image-showcase-container">
          <div className="image-showcase-content">
            <h2>Découvrez Geoptime en action</h2>
            <p>Notre application intuitive transforme la façon dont vous gérez vos déplacements professionnels</p>
          </div>
          <div className="image-showcase-grid">
            <div className="image-card">
              <img src="/img 1.png" alt="Geoptime Application" className="showcase-image" />
              <div className="image-overlay">
                <h3>Interface intuitive</h3>
                <p>Gérez vos tournées en quelques clics</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
