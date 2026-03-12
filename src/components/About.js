import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="about">
      <div className="about-container">
        {/* Header Section */}
        <div className="about-header">
          <div className="about-logo">
            <Link to="/" className="logo-link">
              <img src="/Logo horizontal.svg" alt="Geoptime" className="about-logo-img" />
            </Link>
          </div>
          <h1>Qui sommes-nous</h1>
          <p className="about-subtitle">L'aventure Geoptime : innovation, simplicité et engagement</p>
        </div>

        {/* Introduction Section */}
        <section className="about-section">
          <div className="section-content">
            <h2>Geoptime : L'optimisation des déplacements professionnels</h2>
            <p className="lead-text">
              Geoptime est une entreprise angevine dédiée à la gestion de tournées et à l'optimisation des déplacements professionnels. Grâce à notre application intuitive de gestion de tournées, les entreprises peuvent planifier et optimiser leurs trajets, économisant ainsi un temps précieux tout en améliorant leur efficacité.
            </p>
            <p>
              Que ce soit pour des commerciaux itinérants, des services de maintenance, ou toute autre activité terrain, Geoptime offre des solutions adaptées pour un déplacement plus intelligent et durable.
            </p>
          </div>
        </section>

        {/* Features Section */}
        <section className="about-section features-section">
          <h2>Nos solutions innovantes</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <span>🗺️</span>
              </div>
              <h3>Gestion de contacts sur carte interactive</h3>
              <p>
                Notre système rend la gestion des contacts plus intuitive et vous aide à mieux planifier vos tournées en fonction de leur localisation et de leur importance.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span>🛣️</span>
              </div>
              <h3>Planification d'itinéraires avec multiples arrêts</h3>
              <p>
                Geoptime optimise vos trajets complexes en intégrant tous les points d'arrêt nécessaires, qu'il s'agisse de l'adresse de départ, de l'arrivée, des pauses ou des étapes intermédiaires.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span>⚡</span>
              </div>
              <h3>Optimisez vos trajets en quelques clics</h3>
              <p>
                Dotée d'un module avancé d'optimisation des trajets, elle permet de gagner un temps précieux tout en simplifiant la planification d'itinéraires multiples.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="about-section values-section">
          <h2>Nos valeurs</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3>🎯 Simplicité et efficacité</h3>
              <p>
                Geoptime se distingue par la simplicité et l'efficacité de son logiciel d'optimisation de tournées. Notre application est conçue pour être rapide à prendre en main, accessible, et intégrable avec vos outils existants.
              </p>
            </div>
            <div className="value-item">
              <h3>🌍 Responsabilité environnementale</h3>
              <p>
                Chez Geoptime, nous plaçons la gestion responsable des déplacements professionnels au cœur de nos actions. En utilisant notre solution, les entreprises réduisent non seulement leur temps de déplacement, mais également leurs émissions de CO₂.
              </p>
            </div>
            <div className="value-item">
              <h3>💡 Innovation technologique</h3>
              <p>
                Avec son interface conviviale, Geoptime répond parfaitement aux besoins des professionnels itinérants et des entreprises modernes, combinant technologie de pointe et approche axée sur la simplicité.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="about-section story-section">
          <h2>Une application, une aventure humaine et technologique</h2>
          <div className="story-content">
            <p className="lead-text">
              Née à Angers, Geoptime a pour mission de rendre les déplacements professionnels plus intelligents, efficaces, et respectueux de l'environnement.
            </p>
            <p>
              Fondée par Aurélien Fazilleau et Mathieu Cloarec, l'entreprise s'est rapidement imposée comme un acteur clé dans le domaine des solutions pour professionnels itinérants. En combinant une technologie de pointe et une approche axée sur la simplicité, Geoptime a su conquérir la confiance de nombreuses entreprises sur le terrain.
            </p>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="about-section timeline-section">
          <h2>Notre histoire</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">Origine</div>
              <div className="timeline-content">
                <h3>L'histoire de Geoptime débute</h3>
                <p>
                  Création d'un fichier client intuitif connecté à une carte en temps réel, conçu pour un usage personnel.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2022</div>
              <div className="timeline-content">
                <h3>La motivation professionnelle</h3>
                <p>
                  Les retours positifs de professionnels et de mon entourage m'ont motivés à en faire une solution commercialisable, répondant à leurs besoins.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2023</div>
              <div className="timeline-content">
                <h3>La rencontre fondatrice</h3>
                <p>
                  Grâce au programme des Entrep', un programme d'apprentissage à l'entreprenariat. Mathieu et Aurélien se sont rencontrés, en perfectionnant et en développant le concept initial.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2024</div>
              <div className="timeline-content">
                <h3>Geoptime devient réalité</h3>
                <p>
                  Création des premières versions de Geoptime, avec pour objectif de mettre à disposition une solution innovante et intuitive d'optimisation de tournées, basée sur le prototype de fichier client initial.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-section cta-section">
          <div className="cta-content">
            <h2>Rejoignez l'aventure Geoptime</h2>
            <p>
              Découvrez comment notre solution peut transformer vos déplacements professionnels et optimiser votre efficacité.
            </p>
            <div className="cta-buttons">
              <Link to="/signup" className="btn-primary">Essai gratuit</Link>
              <Link to="/contact" className="btn-outline">Nous contacter</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
