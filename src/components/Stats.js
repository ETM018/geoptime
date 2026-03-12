import React from 'react';

const Stats = () => {
  const stats = [
    { number: "30%", label: "de temps économisé" },
    { number: "2x", label: "plus de livraisons" },
    { number: "25%", label: "CO2 en moins" },
    { number: "98%", label: "de satisfaction client" }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number-large">{stat.number}</div>
              <div className="stat-label-large">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
