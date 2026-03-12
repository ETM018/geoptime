import React, { useState } from 'react';
import { FaQuestionCircle, FaPhone, FaEnvelope, FaClock, FaSearch, FaHeadset, FaTicketAlt, FaArrowRight, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [ticketData, setTicketData] = useState({
    subject: '',
    description: '',
    priority: 'normal',
    name: '',
    email: ''
  });

  const faqData = {
    "général": [
      {
        question: "Qu'est-ce que Geoptime ?",
        answer: "Geoptime est une plateforme SaaS de gestion de tournées qui optimise vos itinéraires pour réduire les coûts, le temps de trajet et votre empreinte carbone."
      },
      {
        question: "Comment fonctionne l'essai gratuit ?",
        answer: "L'essai gratuit dure 15 jours sans engagement. Vous avez accès à toutes les fonctionnalités premium et pouvez annuler à tout moment."
      },
      {
        question: "Geoptime fonctionne-t-il sur mobile ?",
        answer: "Oui, Geoptime est disponible sur iOS et Android. Vous pouvez télécharger l'application depuis l'App Store ou Google Play."
      }
    ],
    "tarification": [
      {
        question: "Quels sont les prix des abonnements ?",
        answer: "Nous proposons 3 formules : Starter (gratuit), Pro (29€/mois) et Enterprise (sur devis). Chaque formule inclut des fonctionnalités spécifiques."
      },
      {
        question: "Puis-je changer de formule à tout moment ?",
        answer: "Oui, vous pouvez passer à une formule supérieure ou inférieure à tout moment. Le changement sera effectif immédiatement et sera prorata."
      },
      {
        question: "Y a-t-il des frais d'installation ?",
        answer: "Non, il n'y a aucun frais d'installation. La mise en place est incluse dans toutes nos formules payantes."
      }
    ],
    "fonctionnalités": [
      {
        question: "Comment ajouter un véhicule ?",
        answer: "Allez dans la section 'Véhicules' de votre tableau de bord, cliquez sur 'Ajouter un véhicule' et remplissez les informations requises (immatriculation, type, capacité)."
      },
      {
        question: "Puis-je optimiser plusieurs tournées en même temps ?",
        answer: "Oui, notre algorithme peut traiter simultanément plusieurs tournées et vous proposer la meilleure répartition pour optimiser votre flotte."
      },
      {
        question: "Comment fonctionnent les alertes ?",
        answer: "Les alertes sont automatiques et vous notifient en temps réel des retards, incidents ou optimisations suggérées. Vous pouvez les personnaliser selon vos préférences."
      }
    ],
    "support": [
      {
        question: "Comment contacter le support technique ?",
        answer: "Vous pouvez nous contacter par téléphone au +33 1 42 68 90 00, par email à support@geoptime.fr ou via le chat disponible sur votre tableau de bord."
      },
      {
        question: "Quels sont les horaires du support ?",
        answer: "Notre support technique est disponible du lundi au vendredi de 9h00 à 18h00, et le samedi de 10h00 à 16h00. Le support d'urgence est disponible 24/7."
      },
      {
        question: "Proposez-vous des formations ?",
        answer: "Oui, nous proposons des formations en ligne et sur site pour votre équipe. Des sessions personnalisées peuvent être organisées selon vos besoins spécifiques."
      }
    ]
  };

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const toggleQuestion = (index) => {
    setExpandedQuestion(expandedQuestion === index ? null : index);
  };

  const filteredFAQ = () => {
    if (!searchTerm) return faqData;
    
    const filtered = {};
    Object.keys(faqData).forEach(category => {
      const questions = faqData[category].filter(item =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (questions.length > 0) {
        filtered[category] = questions;
      }
    });
    return filtered;
  };

  const categories = Object.keys(filteredFAQ());

  const handleTicketInputChange = (e) => {
    const { name, value } = e.target;
    setTicketData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    console.log('Ticket form submitted:', ticketData);
    // Handle ticket submission logic here
    setShowTicketForm(false);
    setTicketData({
      subject: '',
      description: '',
      priority: 'normal',
      name: '',
      email: ''
    });
  };

  const openTicketForm = () => {
    setShowTicketForm(true);
  };

  const closeTicketForm = () => {
    setShowTicketForm(false);
  };

  return (
    <div className="faq-container">
      {/* Header Section */}
      <div className="faq-header">
        <div className="header-content">
          <h1>Centre d'aide</h1>
          <p>Trouvez rapidement des réponses à vos questions</p>
          
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="faq-main">
        {/* Categories Sidebar */}
        <div className="faq-sidebar">
          <h2>Catégories</h2>
          <div className="category-list">
            {categories.map(category => (
              <button
                key={category}
                className={`category-button ${expandedCategory === category ? 'active' : ''}`}
                onClick={() => toggleCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Questions Section */}
        <div className="faq-content">
          {categories.map(category => (
            <div key={category} className="faq-section">
              <h2>{category}</h2>
              {expandedCategory === category && (
                <div className="faq-questions">
                  {filteredFAQ()[category].map((item, index) => (
                    <div key={index} className="faq-item">
                      <button
                        className="faq-question"
                        onClick={() => toggleQuestion(index)}
                      >
                        <FaQuestionCircle className="question-icon" />
                        <span>{item.question}</span>
                        <FaArrowRight className={`expand-icon ${expandedQuestion === index ? 'expanded' : ''}`} />
                      </button>
                      <div className={`faq-answer ${expandedQuestion === index ? 'show' : ''}`}>
                        {item.answer}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Assistance Section */}
      <div className="faq-assistance">
        <div className="assistance-container">
          <h2>Besoin d'aide personnalisée ?</h2>
          <p>Notre équipe d'assistance est là pour vous accompagner</p>
          
          <div className="assistance-grid">
            <div className="assistance-card">
              <div className="assistance-icon">
                <FaHeadset size={32} color="#F59B00" />
              </div>
              <div className="assistance-content">
                <h3>Support technique</h3>
                <p>Assistance technique personnalisée pour résoudre vos problèmes rapidement</p>
                <ul>
                  <li>Support par téléphone et email</li>
                  <li>Réponse garantie sous 24h</li>
                  <li>Support prioritaire</li>
                </ul>
                <Link to="/support" className="btn-primary">
                  <FaArrowRight size={14} />
                  Contacter le support
                </Link>
              </div>
            </div>

            <div className="assistance-card">
              <div className="assistance-icon">
                <FaTicketAlt size={32} color="#F59B00" />
              </div>
              <div className="assistance-content">
                <h3>Ouvrir un ticket</h3>
                <p>Créez un ticket de support pour suivre votre demande et obtenir une assistance ciblée</p>
                <ul>
                  <li>Suivi en temps réel</li>
                  <li>Historique des communications</li>
                  <li>Notifications automatiques</li>
                </ul>
                <button onClick={openTicketForm} className="btn-primary">
                  <FaArrowRight size={14} />
                  Créer un ticket
                </button>
              </div>
            </div>
          </div>

          <div className="assistance-contact">
            <div className="contact-info">
              <div className="contact-item">
                <FaPhone size={20} color="#F59B00" />
                <div>
                  <h4>Support technique</h4>
                  <p>+33 1 42 68 90 00</p>
                  <span>Lun-Ven: 9h00-18h00</span>
                </div>
              </div>
              
              <div className="contact-item">
                <FaEnvelope size={20} color="#F59B00" />
                <div>
                  <h4>Email support</h4>
                  <p>support@geoptime.fr</p>
                  <span>Réponse sous 24h</span>
                </div>
              </div>
            </div>
            
            <div className="contact-actions">
              <Link to="/contact" className="btn-outline">
                Contacter le support
              </Link>
              <Link to="/demo" className="btn-primary">
                Demander une démo
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Form Modal */}
      {showTicketForm && (
        <div className="ticket-modal-overlay">
          <div className="ticket-modal">
            <div className="ticket-modal-header">
              <h2>Créer un ticket de support</h2>
              <button onClick={closeTicketForm} className="close-modal">
                <FaTimes size={20} />
              </button>
            </div>
            
            <form onSubmit={handleTicketSubmit} className="ticket-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nom complet *</label>
                  <input
                    type="text"
                    name="name"
                    value={ticketData.name}
                    onChange={handleTicketInputChange}
                    placeholder="Votre nom complet"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Adresse e-mail *</label>
                  <input
                    type="email"
                    name="email"
                    value={ticketData.email}
                    onChange={handleTicketInputChange}
                    placeholder="votre@email.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Sujet *</label>
                  <input
                    type="text"
                    name="subject"
                    value={ticketData.subject}
                    onChange={handleTicketInputChange}
                    placeholder="Sujet de votre demande"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Priorité</label>
                  <select
                    name="priority"
                    value={ticketData.priority}
                    onChange={handleTicketInputChange}
                    className="priority-select"
                  >
                    <option value="normal">Normal</option>
                    <option value="urgent">Urgent</option>
                    <option value="critical">Critique</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Description *</label>
                  <textarea
                    name="description"
                    value={ticketData.description}
                    onChange={handleTicketInputChange}
                    placeholder="Décrivez votre problème en détail..."
                    rows="6"
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" onClick={closeTicketForm} className="btn-outline">
                  Annuler
                </button>
                <button type="submit" className="btn-primary">
                  <FaArrowRight size={14} />
                  Envoyer le ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FAQ;
