import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Tutorials = () => {
  const [activeCategory, setActiveCategory] = useState('debutant');
  const [expandedVideo, setExpandedVideo] = useState(null);

  const categories = [
    { id: 'debutant', name: 'Débutant', icon: '🎯' },
    { id: 'intermediaire', name: 'Intermédiaire', icon: '📈' },
    { id: 'avance', name: 'Avancé', icon: '🚀' },
    { id: 'astuces', name: 'Astuces', icon: '💡' }
  ];

  const tutorials = {
    debutant: [
      {
        id: 1,
        title: 'Premiers pas avec Geoptime',
        duration: '5:30',
        description: 'Découvrez comment créer votre compte et configurer votre profil',
        thumbnail: '🎥',
        videoUrl: '#',
        steps: [
          'Création de votre compte',
          'Configuration du profil',
          'Ajout de votre première entreprise',
          'Navigation dans l\'interface'
        ]
      },
      {
        id: 2,
        title: 'Importer vos contacts',
        duration: '4:15',
        description: 'Apprenez à importer et gérer votre carnet d\'adresses',
        thumbnail: '📇',
        videoUrl: '#',
        steps: [
          'Import depuis Excel/CSV',
          'Ajout manuel de contacts',
          'Organisation par catégories',
          'Gestion des informations'
        ]
      },
      {
        id: 3,
        title: 'Créer votre première tournée',
        duration: '6:45',
        description: 'Guide complet pour planifier votre première tournée optimisée',
        thumbnail: '🗺️',
        videoUrl: '#',
        steps: [
          'Sélection des contacts',
          'Configuration des points d\'arrêt',
          'Optimisation automatique',
          'Validation et lancement'
        ]
      }
    ],
    intermediaire: [
      {
        id: 4,
        title: 'Optimisation avancée des tournées',
        duration: '8:20',
        description: 'Maîtrisez les algorithmes d\'optimisation de Geoptime',
        thumbnail: '⚡',
        videoUrl: '#',
        steps: [
          'Paramètres d\'optimisation',
          'Contraintes temporelles',
          'Priorisation des arrêts',
          'Analyse des résultats'
        ]
      },
      {
        id: 5,
        title: 'Gestion des équipes multiples',
        duration: '7:10',
        description: 'Organisez et suivez les tournées de plusieurs équipes',
        thumbnail: '👥',
        videoUrl: '#',
        steps: [
          'Création d\'équipes',
          'Assignation des tournées',
          'Suivi en temps réel',
          'Rapports d\'équipe'
        ]
      },
      {
        id: 6,
        title: 'Intégration avec vos outils',
        duration: '5:55',
        description: 'Connectez Geoptime à vos logiciels existants',
        thumbnail: '🔗',
        videoUrl: '#',
        steps: [
          'API Geoptime',
          'Connexion CRM',
          'Synchronisation calendrier',
          'Export de données'
        ]
      }
    ],
    avance: [
      {
        id: 7,
        title: 'Automatisation des tournées récurrentes',
        duration: '9:30',
        description: 'Configurez des tournées automatiques pour vos clients réguliers',
        thumbnail: '🔄',
        videoUrl: '#',
        steps: [
          'Création de modèles',
          'Configuration de récurrence',
          'Gestion des exceptions',
          'Monitoring automatique'
        ]
      },
      {
        id: 8,
        title: 'Analyse et rapports avancés',
        duration: '6:40',
        description: 'Exploitez les données pour optimiser vos opérations',
        thumbnail: '📊',
        videoUrl: '#',
        steps: [
          'Tableaux de bord personnalisés',
          'Métriques de performance',
          'Export des rapports',
          'Analyse comparative'
        ]
      },
      {
        id: 9,
        title: 'Géofencing et alertes',
        duration: '7:25',
        description: 'Configurez des zones géographiques et des alertes automatiques',
        thumbnail: '📍',
        videoUrl: '#',
        steps: [
          'Création de zones',
          'Configuration d\'alertes',
          'Notifications en temps réel',
          'Historique des événements'
        ]
      }
    ],
    astuces: [
      {
        id: 10,
        title: '10 raccourcis pour gagner du temps',
        duration: '4:20',
        description: 'Les raccourcis clavier et gestes essentiels',
        thumbnail: '⌨️',
        videoUrl: '#',
        steps: [
          'Raccourcis clavier',
          'Gestes tactiles',
          'Navigation rapide',
          'Personnalisation'
        ]
      },
      {
        id: 11,
        title: 'Économiser 30% de carburant',
        duration: '5:50',
        description: 'Techniques d\'optimisation pour réduire vos coûts',
        thumbnail: '⛽',
        videoUrl: '#',
        steps: [
          'Regroupement intelligent',
          'Optimisation des horaires',
          'Analyse des coûts',
          'Suivi des économies'
        ]
      },
      {
        id: 12,
        title: 'Gérer les imprévus efficacement',
        duration: '6:15',
        description: 'Comment adapter vos tournées en cas d\'imprévus',
        thumbnail: '⚠️',
        videoUrl: '#',
        steps: [
          'Modification en cours de route',
          'Replanification automatique',
          'Communication avec clients',
          'Gestion des urgences'
        ]
      }
    ]
  };

  const currentTutorials = tutorials[activeCategory] || [];

  return (
    <div className="tutorials">
      <div className="tutorials-container">
        {/* Header */}
        <div className="tutorials-header">
          <div className="tutorials-logo">
            <Link to="/" className="logo-link">
              <img src="/Logo horizontal.svg" alt="Geoptime" className="tutorials-logo-img" />
            </Link>
          </div>
          <h1>Tutoriels Geoptime</h1>
          <p className="tutorials-subtitle">Maîtrisez Geoptime grâce à nos guides vidéo complets</p>
        </div>

        {/* Categories */}
        <div className="categories-section">
          <h2>Catégories de tutoriels</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-card ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <span className="category-count">
                  {tutorials[category.id]?.length || 0} tutoriels
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Tutorials List */}
        <div className="tutorials-list-section">
          <div className="section-header">
            <h2>{categories.find(c => c.id === activeCategory)?.name}</h2>
            <p>{currentTutorials.length} tutoriels disponibles</p>
          </div>
          
          <div className="tutorials-grid">
            {currentTutorials.map(tutorial => (
              <div key={tutorial.id} className="tutorial-card">
                <div className="tutorial-thumbnail">
                  <div className="thumbnail-icon">{tutorial.thumbnail}</div>
                  <div className="video-duration">{tutorial.duration}</div>
                  <button 
                    className="play-button"
                    onClick={() => setExpandedVideo(expandedVideo === tutorial.id ? null : tutorial.id)}
                  >
                    {expandedVideo === tutorial.id ? '⏸️' : '▶️'}
                  </button>
                </div>
                
                <div className="tutorial-content">
                  <h3>{tutorial.title}</h3>
                  <p className="tutorial-description">{tutorial.description}</p>
                  
                  {expandedVideo === tutorial.id && (
                    <div className="tutorial-steps">
                      <h4>📋 Étapes couvertes :</h4>
                      <ul>
                        {tutorial.steps.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ul>
                      <div className="tutorial-actions">
                        <button className="btn-primary">▶️ Lire la vidéo</button>
                        <button className="btn-outline">📄 Télécharger le PDF</button>
                      </div>
                    </div>
                  )}
                  
                  <div className="tutorial-meta">
                    <span className="duration">⏱️ {tutorial.duration}</span>
                    <span className="difficulty">
                      {activeCategory === 'debutant' ? '🟢 Facile' : 
                       activeCategory === 'intermediaire' ? '🟡 Moyen' : 
                       activeCategory === 'avance' ? '🔴 Difficile' : '💡 Astuce'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resources Section */}
        <div className="resources-section">
          <h2>Ressources complémentaires</h2>
          <div className="resources-grid">
            <div className="resource-card">
              <div className="resource-icon">📚</div>
              <h3>Documentation complète</h3>
              <p>Guide PDF détaillé de toutes les fonctionnalités</p>
              <button className="btn-outline">Télécharger</button>
            </div>
            
            <div className="resource-card">
              <div className="resource-icon">🎓</div>
              <h3>Formation certifiante</h3>
              <p>Devenez expert Geoptime avec notre formation en ligne</p>
              <button className="btn-primary">S'inscrire</button>
            </div>
            
            <div className="resource-card">
              <div className="resource-icon">💬</div>
              <h3>Communauté d'utilisateurs</h3>
              <p>Échangez avec d'autres utilisateurs et nos experts</p>
              <button className="btn-outline">Rejoindre</button>
            </div>
            
            <div className="resource-card">
              <div className="resource-icon">🔧</div>
              <h3>Support technique</h3>
              <p>Notre équipe est disponible pour vous aider</p>
              <Link to="/support" className="btn-primary">Contacter le support</Link>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="tutorials-cta">
          <h2>Vous avez besoin d'aide personnalisée ?</h2>
          <p>Nous proposons des formations personnalisées pour votre entreprise</p>
          <div className="cta-buttons">
            <Link to="/demo" className="btn-primary">Demander une démo</Link>
            <Link to="/contact" className="btn-outline">Nous contacter</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tutorials;
