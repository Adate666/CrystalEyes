import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import './Public.css';

export default function Contact() {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.name && formData.email && formData.message) {
      addToast('Message envoyé avec succès ! Nous vous recontacterons.', 'success');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container glass-panel">
        <div className="contact-info">
          <h2>Contactez-nous</h2>
          <p>Notre équipe est à votre disposition pour vous accompagner.</p>
          
          <div className="info-list">
            <div className="info-item">
              <Phone className="info-icon" />
              <span>+228 90 00 00 00</span>
            </div>
            <div className="info-item">
              <Mail className="info-icon" />
              <span>contact@microfinance.tg</span>
            </div>
            <div className="info-item">
              <MapPin className="info-icon" />
              <span>Lomé, Togo</span>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="input-group">
              <label className="input-label">Nom complet</label>
              <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Votre nom" />
            </div>
            <div className="input-group">
              <label className="input-label">Email</label>
              <input type="email" className="input-field" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="Votre email" />
            </div>
            <div className="input-group">
              <label className="input-label">Message</label>
              <textarea className="input-field" required rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} placeholder="Comment pouvons-nous vous aider ?"></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
