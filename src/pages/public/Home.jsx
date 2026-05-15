import React from 'react';
import { ArrowRight, ShieldCheck, Zap, BarChart3 } from 'lucide-react';
import './Public.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="badge-pill">Nouveau: Application v2.0</span>
          <h1 className="hero-title">Gérez votre Microfinance avec <span className="text-gradient">Excellence</span></h1>
          <p className="hero-subtitle">
            Une plateforme tout-en-un pour suivre vos prêts, épargnes et membres avec une interface moderne et sécurisée.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg">Commencer maintenant <ArrowRight size={18} /></button>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card glass-panel">
            <div className="feature-icon"><ShieldCheck size={32} /></div>
            <h3>Sécurité Maximale</h3>
            <p>Vos données financières et celles de vos clients sont protégées et chiffrées de bout en bout.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><Zap size={32} /></div>
            <h3>Rapidité d'exécution</h3>
            <p>Approuvez des prêts et gérez les dépôts en quelques clics grâce à notre interface ultra-rapide.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><BarChart3 size={32} /></div>
            <h3>Analyses Précises</h3>
            <p>Suivez l'évolution de vos finances avec des tableaux de bord dynamiques et des rapports détaillés.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
