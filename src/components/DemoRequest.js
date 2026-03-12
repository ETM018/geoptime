import React, { useState } from 'react';
import { FaCalendarAlt, FaUsers, FaClock, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const DemoRequest = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    employees: '',
    currentSolution: '',
    demoDate: '',
    demoTime: '',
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
    console.log('Demo request submitted:', formData);
    // Handle demo request logic here
  };

  return (
    <div className="demo-container">
      {/* Left Section */}
      <div className="demo-left">
        <div className="demo-header">
          <h1>Demandez une démo</h1>
          <p>Découvrez comment Geoptime peut transformer votre logistique</p>
          
          <div className="demo-features">
            <div className="feature-item">
              <FaCalendarAlt size={24} color="#F59B00" />
              <div>
                <h3>30 minutes</h3>
                <p>Durée de la démo personnalisée</p>
              </div>
            </div>
            
            <div className="feature-item">
              <FaUsers size={24} color="#F59B00" />
              <div>
                <h3>100% en ligne</h3>
                <p>Démonstration via visioconférence</p>
              </div>
            </div>
            
            <div className="feature-item">
              <FaClock size={24} color="#F59B00" />
              <div>
                <h3>Flexible</h3>
                <p>Choisissez votre créneau horaire</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="demo-right">
        <div className="demo-form-container">
          <h2>Réservez votre démo</h2>
          <p>Remplissez le formulaire ci-dessous et notre équipe vous contactera</p>
          
          <form onSubmit={handleSubmit} className="demo-form">
            <div className="form-row">
              <div className="form-group">
                <label>Nom complet *</label>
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
                <label>Adresse e-mail professionnelle *</label>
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
                <label>Nom de l'entreprise *</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Entreprise ABC"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Téléphone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+33 1 42 68 90 00"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Nombre d'employés</label>
                <input
                  type="number"
                  name="employees"
                  value={formData.employees}
                  onChange={handleInputChange}
                  placeholder="10-50"
                  min="1"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Solution actuelle</label>
                <select
                  name="currentSolution"
                  value={formData.currentSolution}
                  onChange={handleInputChange}
                >
                  <option value="">Sélectionnez...</option>
                  <option value="excel">Excel / Google Sheets</option>
                  <option value="other">Autre logiciel</option>
                  <option value="none">Aucune solution</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date souhaitée pour la démo *</label>
                <input
                  type="date"
                  name="demoDate"
                  value={formData.demoDate}
                  onChange={handleInputChange}
                  min=""
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Créneau horaire préféré *</label>
                <select
                  name="demoTime"
                  value={formData.demoTime}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Sélectionnez...</option>
                  <option value="9h-10h">9h00 - 10h00</option>
                  <option value="10h-11h">10h00 - 11h00</option>
                  <option value="11h-12h">11h00 - 12h00</option>
                  <option value="14h-15h">14h00 - 15h00</option>
                  <option value="15h-16h">15h00 - 16h00</option>
                  <option value="16h-17h">16h00 - 17h00</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Message additionnel</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Décrivez vos besoins spécifiques ou questions..."
                  rows="4"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary demo-btn">
              <FaCheckCircle size={16} />
              Confirmer la demande de démo
            </button>
          </form>

          <div className="demo-footer">
            <p>
              <FaCheckCircle size={14} color="#10b981" />
              Votre démo est 100% gratuite et sans engagement
            </p>
            <p>
              Vous préférez parler directement ? 
              <Link to="/contact" className="contact-link">
                Contactez notre équipe commerciale
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoRequest;
