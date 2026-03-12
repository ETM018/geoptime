import React from 'react';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <div className="cta-banner">
            <span>Offre limitée - Essai gratuit 15 jours</span>
          </div>
          <h2 className="cta-title">Prêt à révolutionner votre logistique ?</h2>
          <p className="cta-subtitle">
            Rejoignez plus de 500 entreprises qui optimisent déjà leurs tournées avec Geoptime. 
            Aucun engagement, résiliation en un clic.
          </p>
          <div className="cta-buttons">
            <button className="btn-primary btn-large">Commencer gratuitement →</button>
            <button className="btn-outline btn-large">Demander une démo</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
