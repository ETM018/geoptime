import React from 'react';
import { FaRoute, FaClock, FaLeaf, FaMapMarkerAlt, FaTruck, FaChartBar } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaRoute size={48} color="#0C4497" />,
      title: "Planification intelligente",
      description: "Algorithmes avancés pour optimiser vos itinéraires et réduire les distances parcourues."
    },
    {
      icon: <FaClock size={48} color="#0C4497" />,
      title: "Gain de temps réel",
      description: "Suivez vos véhicules en direct et ajustez les itinéraires en temps réel."
    },
    {
      icon: <FaLeaf size={48} color="#0C4497" />,
      title: "Réduction CO2",
      description: "Suivez et réduisez votre empreinte carbone avec des rapports détaillés."
    },
    {
      icon: <FaMapMarkerAlt size={48} color="#0C4497" />,
      title: "Suivi en temps réel",
      description: "Localisation précise de vos véhicules et notifications instantanées."
    },
    {
      icon: <FaTruck size={48} color="#0C4497" />,
      title: "Multi-véhicules",
      description: "Gérez facilement toute votre flotte depuis une interface unique."
    },
    {
      icon: <FaChartBar size={48} color="#0C4497" />,
      title: "Rapports & Analyses",
      description: "Tableaux de bord complets pour analyser vos performances et optimiser vos coûts."
    }
  ];

  return (
    <section className="features-preview">
      <div className="container">
        <h2 className="section-title">Tout ce dont vous avez besoin pour piloter votre logistique</h2>
        <p className="section-subtitle">
          Geoptime est la plateforme tout-en-un pour planifier, optimiser et analyser vos tournées de livraison.
        </p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
