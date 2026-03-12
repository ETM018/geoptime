import React from 'react';
import { FaCheck, FaTimes } from 'react-icons/fa';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "Gratuit",
      description: "Idéal pour les indépendants et petites équipes.",
      features: [
        "Jusqu'à 2 véhicules",
        "100 arrêts / jour",
        "Optimisation basique",
        "Export PDF",
        "Support email"
      ],
      excludedFeatures: [
        "Suivi temps réel",
        "Rapports & analytics",
        "Intégrations CRM/ERP"
      ],
      buttonText: "Commencer gratuitement",
      isPopular: false
    },
    {
      name: "Pro",
      price: "29€/mois",
      description: "Pour les PME avec une flotte active.",
      features: [
        "Jusqu'à 10 véhicules",
        "Arrêts illimités",
        "Optimisation IA avancée",
        "Suivi temps réel",
        "Rapports & analytics",
        "Suivi CO2 détaillé",
        "Support prioritaire"
      ],
      excludedFeatures: [
        "Intégrations CRM/ERP"
      ],
      buttonText: "Essayer 15 jours gratuit",
      isPopular: true
    },
    {
      name: "Enterprise",
      price: "Sur devis",
      description: "Pour les grandes flottes et groupes.",
      features: [
        "Véhicules illimités",
        "Arrêts illimités",
        "Algorithmes sur mesure",
        "API complète",
        "SSO & gestion des droits",
        "Intégrations CRM/ERP",
        "Formation dédiée",
        "SLA garanti 99.9% + Account manager"
      ],
      excludedFeatures: [],
      buttonText: "Nous contacter",
      isPopular: false
    }
  ];

  return (
    <section className="pricing">
      <div className="container">
        <h2 className="section-title">Des tarifs simples, sans surprise</h2>
        <p className="section-subtitle">
          Essai gratuit 15 jours. Aucune carte bancaire requise. Résiliez quand vous voulez.
        </p>
        
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.isPopular ? 'popular' : ''}`}>
              {plan.isPopular && (
                <div className="popular-badge">Le plus populaire</div>
              )}
              
              <div className="pricing-header">
                <h3>{plan.name}</h3>
                <div className="pricing-price">
                  <span className="price">{plan.price}</span>
                </div>
                <p className="pricing-description">{plan.description}</p>
              </div>
              
              <div className="pricing-features">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="feature-included">
                    <FaCheck color="#0C4497" />
                    <span>{feature}</span>
                  </div>
                ))}
                
                {plan.excludedFeatures.map((feature, featureIndex) => (
                  <div key={featureIndex} className="feature-excluded">
                    <FaTimes color="#ef4444" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className={`pricing-button ${plan.isPopular ? 'btn-primary' : 'btn-outline'}`}>
                {plan.buttonText} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
