import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Marie Dubois",
      title: "Directrice Logistique",
      company: "Transport Express",
      rating: 5,
      text: "Geoptime a transformé notre façon de gérer les tournées. Nous avons réduit nos coûts de 25% et amélioré notre service client."
    },
    {
      name: "Jean Martin",
      title: "Gérant",
      company: "Livraison Rapide",
      rating: 5,
      text: "Une solution intuitive et efficace. Nos chauffeurs sont plus sereins et nos clients plus satisfaits."
    },
    {
      name: "Sophie Bernard",
      title: "Responsable Opérations",
      company: "Eco-Logistique",
      rating: 5,
      text: "L'impact écologique était notre priorité. Avec Geoptime, nous avons réduit nos émissions de CO2 de 30%."
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? "star filled" : "star"}>
        ★
      </span>
    ));
  };

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">Ils nous font confiance</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.title}</p>
                <span className="company">{testimonial.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
