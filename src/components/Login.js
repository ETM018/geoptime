import React, { useState } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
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
    console.log('Login form submitted:', formData);
    // Handle login logic here
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-header">
          <div className="login-logo">
            <img src="/Logo horizontal.svg" alt="Geoptime" className="login-logo-img" />
            <img src="https://via.placeholder.com/400x300/1A2B4B/F59B00?text=Geoptime+Dashboard" alt="Geoptime Dashboard" />
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="login-right">
        <form onSubmit={handleSubmit} className="login-form">
          <h2>Connexion à votre compte</h2>
          
          <div className="form-group">
            <label>Adresse e-mail professionnelle</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="exemple@entreprise.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Entrez votre mot de passe"
              required
            />
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleInputChange}
              />
              Se souvenir de moi
            </label>
            <Link to="/forgot-password" className="forgot-link">
              Mot de passe oublié ?
            </Link>
          </div>

          <button type="submit" className="btn-primary login-btn">
            Se connecter
          </button>
        </form>

        <div className="google-signup">
          <p>Ou continuer avec</p>
          <button type="button" className="google-btn">
            <FaGoogle size={20} />
            Continuer avec Google
          </button>
        </div>

        <div className="login-footer">
          <p>
            Pas encore de compte ? 
            <Link to="/signup" className="signup-link">
              S'inscrire gratuitement
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
