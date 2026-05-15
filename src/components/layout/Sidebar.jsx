import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, CreditCard, PiggyBank, Settings, LogOut, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

export default function Sidebar({ isOpen, setIsOpen }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <aside className={`sidebar glass-panel ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">C</div>
        <h2>CrystalEyes</h2>
        {isOpen && (
          <button className="icon-btn mobile-close-btn" onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        )}
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/app" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} end>
          <LayoutDashboard size={20} />
          <span>Tableau de Bord</span>
        </NavLink>
        <NavLink to="/app/membres" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Users size={20} />
          <span>Membres</span>
        </NavLink>
        <NavLink to="/app/prets" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <CreditCard size={20} />
          <span>Prêts</span>
        </NavLink>
        <NavLink to="/app/epargnes" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <PiggyBank size={20} />
          <span>Épargnes</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/app/parametres" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Settings size={20} />
          <span>Paramètres</span>
        </NavLink>
        <button 
          className="nav-item" 
          onClick={handleLogout}
          style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger-color)', marginTop: '0.5rem' }}
        >
          <LogOut size={20} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
