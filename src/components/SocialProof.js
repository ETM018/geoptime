import React from 'react';

const SocialProof = () => {
  const partners = [
    "PARTENAIRE 1",
    "PARTENAIRE 2", 
    "PARTENAIRE 3",
    "PARTENAIRE 4",
    "PARTENAIRE 5",
    "PARTENAIRE 6"
  ];

  return (
    <section className="social-proof">
      <div className="container">
        <h3 className="social-proof-title">Ils nous font confiance</h3>
        <div className="partners-grid">
          {partners.map((partner, index) => (
            <div key={index} className="partner-logo grayscale">
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
