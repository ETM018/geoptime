import React from 'react';
import { FaMapMarkerAlt, FaBell, FaFileAlt, FaStar } from 'react-icons/fa';

const MobileApp = () => {
  const features = [
    {
      icon: <FaMapMarkerAlt size={24} color="#0C4497" />,
      title: "GPS temps réel < 10s"
    },
    {
      icon: <FaBell size={24} color="#0C4497" />,
      title: "Alertes retards Auto"
    },
    {
      icon: <FaFileAlt size={24} color="#0C4497" />,
      title: "Rapports Hebdo"
    },
    {
      icon: <FaStar size={24} color="#0C4497" />,
      title: "Bilan CO2 Live"
    }
  ];

  return (
    <section className="mobile-app">
      <div className="container">
        <div className="mobile-content">
          <div className="mobile-text">
            <h2 className="section-title">Disponible sur toutes vos plateformes</h2>
            <p className="section-subtitle">
              Téléchargez Geoptime sur votre appareil préféré et commencez à optimiser vos trajets dès aujourd'hui. 
              Compatible iOS, Android et Web.
            </p>
            
            <div className="app-buttons">
              <button className="app-button">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l1.416 1.416-8.834 8.834L3.609 22.186l10.89-10.48zm2.828-2.828l2.829 2.829a1 1 0 0 1 0 1.414l-2.829 2.829-2.828-2.829 2.828-2.828v.001zm-5.657 5.657l-8.834 8.834 4.372-4.372 8.834-8.834-4.372 4.372z"/>
                </svg>
                <div className="app-button-text">
                  <span className="app-button-small">Disponible sur</span>
                  <span className="app-button-large">Google Play</span>
                </div>
              </button>
              
              <button className="app-button">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="app-button-text">
                  <span className="app-button-small">Télécharger sur</span>
                  <span className="app-button-large">App Store</span>
                </div>
              </button>
            </div>
          </div>
          
          <div className="mobile-features">
            {features.map((feature, index) => (
              <div key={index} className="mobile-feature-card">
                <div className="mobile-feature-icon">
                  {feature.icon}
                </div>
                <span>{feature.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
