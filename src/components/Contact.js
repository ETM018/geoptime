import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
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
    console.log('Contact form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <div className="contact-container">
      {/* Left Section - Map */}
      <div className="contact-left">
        <div className="contact-map">
          <div className="map-placeholder">
            <FaMapMarkerAlt size={48} color="#F59B00" />
            <h2>Paris, France</h2>
            <p>123 Avenue des Champs-Élysées</p>
            <p>75008 Paris</p>
          </div>
        </div>
      </div>

      {/* Right Section - Contact Form */}
      <div className="contact-right">
        <div className="contact-content">
          <h1>Contactez-nous</h1>
          <p>Nous sommes là pour répondre à toutes vos questions</p>
          
          <div className="contact-info">
            <div className="info-item">
              <FaPhone size={24} color="#F59B00" />
              <div>
                <h3>Téléphone</h3>
                <p>+33 1 42 68 90 00</p>
                <span>Lun - Ven: 9h00 - 18h00</span>
              </div>
            </div>
            
            <div className="info-item">
              <FaEnvelope size={24} color="#F59B00" />
              <div>
                <h3>E-mail</h3>
                <p>contact@geoptime.fr</p>
                <span>Réponse sous 24h</span>
              </div>
            </div>
            
            <div className="info-item">
              <FaClock size={24} color="#F59B00" />
              <div>
                <h3>Horaires</h3>
                <p>Lun - Ven: 9h00 - 18h00</p>
                <p>Sam: 10h00 - 16h00</p>
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label>Nom complet</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Votre nom"
                required
              />
            </div>

            <div className="form-group">
              <label>Adresse e-mail</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="votre@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Sujet</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Sujet de votre message"
                required
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Écrivez votre message ici..."
                rows="5"
                required
              />
            </div>

            <button type="submit" className="btn-primary">
              Envoyer le message
            </button>
          </form>

          <div className="contact-links">
            <Link to="/demo" className="demo-link">
              Demander une démo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
