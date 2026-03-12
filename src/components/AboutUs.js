import React from 'react';

const AboutUs = () => {
  const stats = [
    { number: "2021", label: "Fondée à Angers" },
    { number: "25", label: "collaborateurs" },
    { number: "500+", label: "entreprises actives" },
    { number: "98%", label: "satisfaction client" }
  ];

  const founders = [
    {
      name: "Aurélien Fazilleau",
      title: "Co-fondateur & CEO",
      initials: "AF"
    },
    {
      name: "Mathieu Cloarec", 
      title: "Co-fondateur & CTO",
      initials: "MC"
    }
  ];

  return (
    <section className="about-us">
      <div className="container">
        <h2 className="section-title">Une équipe angevine passionnée par la logistique</h2>
        <p className="section-subtitle">
          Née à Angers en 2021, Geoptime est le fruit de la rencontre entre deux experts de la logistique 
          et du numérique. Notre mission : rendre l'optimisation des tournées accessible à toutes les entreprises, 
          des PME aux grands comptes.
        </p>
        
        <div className="about-content">
          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="about-stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="about-text">
            <h3>Les fondateurs</h3>
            <p>
              Aurélien Fazilleau et Mathieu Cloarec, experts en logistique et technologie, 
              ont créé Geoptime pour répondre aux défis de la mobilité professionnelle. 
              Leur expertise combinée permet d'offrir une solution innovante qui allie 
              performance et durabilité.
            </p>
            
            <div className="founders-grid">
              {founders.map((founder, index) => (
                <div key={index} className="founder-card">
                  <div className="founder-avatar">
                    <span>{founder.initials}</span>
                  </div>
                  <div className="founder-info">
                    <h4>{founder.name}</h4>
                    <p>{founder.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
