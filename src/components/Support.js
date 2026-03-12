import React, { useState } from 'react';
import { FaHeadset, FaEnvelope, FaPhone, FaComments, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Support = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'normal'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Support form submitted:', formData);
    // Handle support request logic here
  };

  return (
    <div className="support-container">
      {/* Header Section */}
      <div className="support-header">
        <div className="support-header-content">
          <FaHeadset size={48} color="#F59B00" />
          <h1>Support client</h1>
          <p>Notre équipe est là pour vous aider à trouver des solutions</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="support-main">
        <div className="support-grid">
          {/* Contact Options */}
          <div className="support-card">
            <div className="support-icon">
              <FaPhone size={32} color="#F59B00" />
            </div>
            <h3>Par téléphone</h3>
            <p>+33 1 42 68 90 00</p>
            <span>Lun - Ven: 9h00 - 18h00</span>
          </div>

          <div className="support-card">
            <div className="support-icon">
              <FaEnvelope size={32} color="#F59B00" />
            </div>
            <h3>Par email</h3>
            <p>support@geoptime.fr</p>
            <span>Réponse sous 24h</span>
          </div>

          <div className="support-card">
            <div className="support-icon">
              <FaComments size={32} color="#F59B00" />
            </div>
            <h3>Chat en direct</h3>
            <p>Disponible 24/7</p>
            <span>Réponse immédiate</span>
          </div>
        </div>

        {/* Support Form */}
        <div className="support-form-section">
          <h2>Envoyez-nous un message</h2>
          <form onSubmit={handleSubmit} className="support-form">
            <div className="form-row">
              <div className="form-group">
                <label>Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Jean Dupont"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Adresse e-mail</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="jean@entreprise.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Sujet</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Sujet de votre demande"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Décrivez votre demande en détail..."
                  rows="6"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Priorité</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                >
                  <option value="normal">Normal</option>
                  <option value="urgent">Urgent</option>
                  <option value="critical">Critique</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary support-btn">
              <FaArrowRight size={16} />
              Envoyer la demande
            </button>
          </form>
        </div>

        {/* Quick Links */}
        <div className="support-quick-links">
          <h3>Liens rapides</h3>
          <div className="quick-links-grid">
            <Link to="/faq" className="quick-link">
              <div className="quick-link-icon">
                <FaComments size={20} />
              </div>
              <div className="quick-link-content">
                <h4>FAQ</h4>
                <p>Questions fréquentes</p>
              </div>
            </Link>

            <Link to="/demo" className="quick-link">
              <div className="quick-link-icon">
                <FaHeadset size={20} />
              </div>
              <div className="quick-link-content">
                <h4>Demande de démo</h4>
                <p>Découvrez nos fonctionnalités</p>
              </div>
            </Link>

            <Link to="/contact" className="quick-link">
              <div className="quick-link-icon">
                <FaEnvelope size={20} />
              </div>
              <div className="quick-link-content">
                <h4>Contact commercial</h4>
                <p>Parlez à nos experts</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
