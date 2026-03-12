import React, { useState, Fragment } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Signup = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    password: '',
    acceptTerms: false,
    acceptPrivacy: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  const nextStep = () => {
    if (step < 2) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <Fragment>
      <div className="signup-left">
        <div className="signup-header">
          <div className="signup-logo">
            <Link to="/" className="logo-link">
              <img src="/Logo horizontal.svg" alt="Geoptime" className="signup-logo-img" />
            </Link>
          </div>
          <h1>Rejoignez Geoptime</h1>
          <p>Optimisez vos tournées et réduisez vos coûts dès aujourd'hui</p>
        </div>
        
        <div className="signup-features">
          <div className="feature-item">
            <span className="feature-icon">✓</span>
            <span>Essai gratuit 15 jours</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">✓</span>
            <span>Aucune carte de crédit requise</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">✓</span>
            <span>Annulation à tout moment</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">✓</span>
            <span>Support technique 24/7</span>
          </div>
        </div>
      </div>

      <div className="signup-right">
        <form onSubmit={handleSubmit} className="signup-form">
          {step === 1 && (
            <div className="form-step">
              <h2>Informations personnelles</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>Prénom</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Jean"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Nom</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Dupont"
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="jean.dupont@email.com"
                    required
                  />
                </div>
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
              <div className="form-actions">
                <button type="button" onClick={nextStep} className="btn-primary">
                  Suivant
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <h2>Informations entreprise</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>Entreprise</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Entreprise ABC"
                  />
                </div>
                <div className="form-group">
                  <label>Mot de passe</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={handleInputChange}
                      required
                    />
                    J'accepte les <a href="#" className="link">conditions d'utilisation</a>
                  </label>
                </div>
                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="acceptPrivacy"
                      checked={formData.acceptPrivacy}
                      onChange={handleInputChange}
                      required
                    />
                    J'accepte la <a href="#" className="link">politique de confidentialité</a>
                  </label>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" onClick={prevStep} className="btn-outline">
                  Précédent
                </button>
                <button type="submit" className="btn-primary">
                  Créer mon compte
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="signup-divider">
          <span>ou</span>
        </div>

        <div className="social-signup">
          <button className="google-signup">
            <FaGoogle />
            <span>S'inscrire avec Google</span>
          </button>
        </div>

        <div className="signup-login">
          <span>Déjà un compte ?</span>
          <a href="/login" className="link">Se connecter</a>
        </div>
      </div>
    </Fragment>
  );
};

export default Signup;
