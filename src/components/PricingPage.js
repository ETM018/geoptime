import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState('professional');

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Parfait pour les petites entreprises et les indépendants',
      price: billingCycle === 'monthly' ? 29 : 290,
      yearlyPrice: 290,
      monthlyPrice: 29,
      features: [
        'Jusqu\'à 5 utilisateurs',
        '100 contacts par mois',
        '10 tournées par mois',
        'Optimisation basique',
        'Application mobile',
        'Support email'
      ],
      highlighted: false,
      cta: 'Commencer gratuitement'
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Idéal pour les PME et équipes en croissance',
      price: billingCycle === 'monthly' ? 79 : 790,
      yearlyPrice: 790,
      monthlyPrice: 79,
      features: [
        'Jusqu\'à 20 utilisateurs',
        '1 000 contacts par mois',
        '100 tournées par mois',
        'Optimisation avancée',
        'Application mobile + Tableau de bord',
        'Intégration API',
        'Support prioritaire',
        'Rapports détaillés'
      ],
      highlighted: true,
      cta: 'Essai gratuit 14 jours',
      badge: 'Le plus populaire'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Solution complète pour les grandes entreprises',
      price: billingCycle === 'monthly' ? 199 : 1990,
      yearlyPrice: 1990,
      monthlyPrice: 199,
      features: [
        'Utilisateurs illimités',
        'Contacts illimités',
        'Tournées illimitées',
        'Optimisation IA avancée',
        'Application mobile + Tableau de bord + API',
        'Intégrations multiples',
        'Support dédié 24/7',
        'Rapports personnalisés',
        'Formation sur mesure',
        'SLA garanti'
      ],
      highlighted: false,
      cta: 'Contacter les ventes'
    }
  ];

  const addons = [
    {
      id: 'additional-users',
      name: 'Utilisateurs supplémentaires',
      price: billingCycle === 'monthly' ? 9 : 90,
      description: 'Ajoutez des utilisateurs à votre plan',
      icon: '👥'
    },
    {
      id: 'advanced-analytics',
      name: 'Analytics avancés',
      price: billingCycle === 'monthly' ? 19 : 190,
      description: 'Analyse approfondie et prédictions',
      icon: '📊'
    },
    {
      id: 'white-label',
      name: 'White Label',
      price: billingCycle === 'monthly' ? 99 : 990,
      description: 'Personnalisez l\'application avec votre marque',
      icon: '🏷️'
    },
    {
      id: 'priority-support',
      name: 'Support Prioritaire+',
      price: billingCycle === 'monthly' ? 29 : 290,
      description: 'Support dédié avec temps de réponse garanti',
      icon: '⚡'
    }
  ];

  const faq = [
    {
      question: 'Puis-je changer de plan à tout moment ?',
      answer: 'Oui, vous pouvez passer à un plan supérieur à tout moment. Le changement sera effectif immédiatement et nous ajusterons le prorata de votre facturation.'
    },
    {
      question: 'Comment fonctionne l\'essai gratuit ?',
      answer: 'L\'essai gratuit de 14 jours vous donne accès à toutes les fonctionnalités du plan Professional. Aucune carte de crédit n\'est requise pour commencer.'
    },
    {
      question: 'Quelles méthodes de paiement acceptez-vous ?',
      answer: 'Nous acceptons les cartes de crédit, virements bancaires et PayPal. Les paiements sont sécurisés et facturés en euros.'
    },
    {
      question: 'Y a-t-il un contrat d\'engagement ?',
      answer: 'Non, tous nos plans sont sans engagement. Vous pouvez résilier votre abonnement à tout moment avec 30 jours de préavis.'
    }
  ];

  return (
    <div className="pricing-page">
      <div className="pricing-container">
        {/* Header */}
        <div className="pricing-header">
          <div className="pricing-logo">
            <Link to="/" className="logo-link">
              <img src="/Logo horizontal.svg" alt="Geoptime" className="pricing-logo-img" />
            </Link>
          </div>
          <h1>Tarifs Geoptime</h1>
          <p className="pricing-subtitle">Choisissez le plan parfait pour optimiser vos déplacements professionnels</p>
        </div>

        {/* Billing Toggle */}
        <div className="billing-toggle">
          <span className={`toggle-option ${billingCycle === 'monthly' ? 'active' : ''}`} 
                onClick={() => setBillingCycle('monthly')}>
            Facturation mensuelle
          </span>
          <span className={`toggle-option ${billingCycle === 'yearly' ? 'active' : ''}`} 
                onClick={() => setBillingCycle('yearly')}>
            Facturation annuelle
            <span className="discount-badge">-2 mois offerts</span>
          </span>
        </div>

        {/* Pricing Plans */}
        <div className="pricing-plans">
          {plans.map(plan => (
            <div key={plan.id} 
                 className={`plan-card ${plan.highlighted ? 'highlighted' : ''} ${selectedPlan === plan.id ? 'selected' : ''}`}
                 onClick={() => setSelectedPlan(plan.id)}>
              {plan.badge && (
                <div className="plan-badge">{plan.badge}</div>
              )}
              
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
              </div>

              <div className="plan-price">
                <span className="currency">€</span>
                <span className="amount">{plan.price}</span>
                <span className="period">/{billingCycle === 'monthly' ? 'mois' : 'an'}</span>
                {billingCycle === 'yearly' && (
                  <div className="monthly-equivalent">
                    Soit €{plan.monthlyPrice}/mois
                  </div>
                )}
              </div>

              <div className="plan-features">
                <ul>
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <span className="check-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="plan-cta">
                <Link to={plan.id === 'enterprise' ? '/contact' : '/signup'} 
                      className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-outline'}`}>
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Addons Section */}
        <div className="addons-section">
          <h2>Complétez votre plan</h2>
          <p className="addons-description">Ajoutez des fonctionnalités supplémentaires pour répondre à vos besoins spécifiques</p>
          
          <div className="addons-grid">
            {addons.map(addon => (
              <div key={addon.id} className="addon-card">
                <div className="addon-icon">{addon.icon}</div>
                <h3>{addon.name}</h3>
                <p>{addon.description}</p>
                <div className="addon-price">
                  <span className="currency">€</span>
                  <span className="amount">{addon.price}</span>
                  <span className="period">/{billingCycle === 'monthly' ? 'mois' : 'an'}</span>
                </div>
                <button className="btn-outline">Ajouter</button>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="comparison-section">
          <h2>Comparaison des fonctionnalités</h2>
          <div className="comparison-table">
            <div className="table-header">
              <div className="feature-column">Fonctionnalités</div>
              <div className="plan-column">Starter</div>
              <div className="plan-column highlighted">Professional</div>
              <div className="plan-column">Enterprise</div>
            </div>
            
            <div className="table-row">
              <div className="feature-column">Utilisateurs</div>
              <div className="plan-column">Jusqu\'à 5</div>
              <div className="plan-column highlighted">Jusqu\'à 20</div>
              <div className="plan-column">Illimités</div>
            </div>
            
            <div className="table-row">
              <div className="feature-column">Contacts</div>
              <div className="plan-column">100/mois</div>
              <div className="plan-column highlighted">1 000/mois</div>
              <div className="plan-column">Illimités</div>
            </div>
            
            <div className="table-row">
              <div className="feature-column">Tournées</div>
              <div className="plan-column">10/mois</div>
              <div className="plan-column highlighted">100/mois</div>
              <div className="plan-column">Illimitées</div>
            </div>
            
            <div className="table-row">
              <div className="feature-column">Optimisation</div>
              <div className="plan-column">Basique</div>
              <div className="plan-column highlighted">Avancée</div>
              <div className="plan-column">IA Avancée</div>
            </div>
            
            <div className="table-row">
              <div className="feature-column">Support</div>
              <div className="plan-column">Email</div>
              <div className="plan-column highlighted">Prioritaire</div>
              <div className="plan-column">Dédié 24/7</div>
            </div>
            
            <div className="table-row">
              <div className="feature-column">API</div>
              <div className="plan-column">✗</div>
              <div className="plan-column highlighted">✓</div>
              <div className="plan-column">✓</div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>Questions fréquentes</h2>
          <div className="faq-list">
            {faq.map((item, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question">
                  <h3>{item.question}</h3>
                </div>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="pricing-cta">
          <h2>Prêt à optimiser vos déplacements ?</h2>
          <p>Rejoignez des centaines d'entreprises qui font déjà confiance à Geoptime</p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn-primary">Commencer l'essai gratuit</Link>
            <Link to="/demo" className="btn-outline">Demander une démo</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
