import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Shield, LogOut, User, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import '../layout/Header.css'; // Reusing header styles

export default function ClientLayout() {
  const { currentUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-container" style={{ flexDirection: 'column' }}>
      {/* Client Header */}
      <header className="header glass-panel" style={{ margin: '1rem 2rem', width: 'auto' }}>
        <div className="navbar-logo">
          <Shield size={24} className="logo-icon-public" />
          <h2>CrystalEyes</h2>
        </div>
        
        <div className="header-actions">
          <button className="icon-btn" onClick={toggleTheme} title="Changer le thème" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className="user-profile">
            <div className="avatar">
              <User size={20} />
            </div>
            <div className="user-info">
              <span className="user-name">{currentUser?.name}</span>
              <span className="user-role">Espace Client</span>
            </div>
          </div>
          <button className="icon-btn" onClick={handleLogout} title="Se déconnecter" style={{ marginLeft: '1rem', color: 'var(--danger-color)' }}>
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="main-content" style={{ marginLeft: 0, paddingTop: 0 }}>
        <Outlet />
      </main>
    </div>
  );
}
