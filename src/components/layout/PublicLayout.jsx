import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Shield, Sun, Moon } from 'lucide-react';
import Modal from '../ui/Modal';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import './PublicLayout.css';

export default function PublicLayout() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if(loginForm.email && loginForm.password) {
      const user = login(loginForm.email, loginForm.password);
      if (user) {
        setIsLoginOpen(false);
        if (user.role === 'Client') {
          navigate('/client');
        } else {
          navigate('/app');
        }
      }
    }
  };

  return (
    <div className="public-container">
      <nav className="public-navbar glass-panel">
        <div className="navbar-logo">
          <Shield size={24} className="logo-icon-public" />
          <h2>CrystalEyes</h2>
        </div>
        
        <div className="navbar-links">
          <NavLink to="/" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Accueil</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={toggleTheme} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="btn btn-primary" onClick={() => setIsLoginOpen(true)}>
            Espace Client
          </button>
        </div>
      </nav>

      <main className="public-content">
        <Outlet />
      </main>

      <Modal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} title="Connexion">
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="input-group">
            <label className="input-label">Adresse Email</label>
            <input type="email" required className="input-field" placeholder="admin@crystaleyes.tg" value={loginForm.email} onChange={e => setLoginForm({...loginForm, email: e.target.value})} />
          </div>
          <div className="input-group">
            <label className="input-label">Mot de passe</label>
            <input type="password" required className="input-field" placeholder="••••••••" value={loginForm.password} onChange={e => setLoginForm({...loginForm, password: e.target.value})} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Se connecter
          </button>
        </form>
      </Modal>
    </div>
  );
}
