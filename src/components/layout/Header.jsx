import React, { useState } from 'react';
import { Bell, Search, User, CheckCircle, Menu, Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import './Header.css';

export default function Header({ toggleSidebar }) {
  const { notifications, markNotificationsAsRead } = useApp();
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications && unreadCount > 0) {
      markNotificationsAsRead();
    }
  };

  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {toggleSidebar && (
          <button className="icon-btn mobile-menu-btn" onClick={toggleSidebar}>
            <Menu size={24} />
          </button>
        )}
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Rechercher..." className="search-input" />
        </div>
      </div>
      
      <div className="header-actions">
        <button className="icon-btn" onClick={toggleTheme} title="Changer le thème">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div style={{ position: 'relative' }}>
          <button className="icon-btn" onClick={toggleNotifications}>
            <Bell size={20} />
            {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
          </button>
          
          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="notifications-header">
                <h4>Notifications</h4>
              </div>
              <div className="notifications-list">
                {notifications.length === 0 ? (
                  <div className="notification-empty">Aucune notification</div>
                ) : (
                  notifications.map(notif => (
                    <div key={notif.id} className={`notification-item ${!notif.isRead ? 'unread' : ''}`}>
                      <div className="notification-icon">
                        <CheckCircle size={16} />
                      </div>
                      <div className="notification-content">
                        <p>{notif.message}</p>
                        <span className="notification-time">{notif.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <span className="user-name">Admin</span>
            <span className="user-role">Agent de crédit</span>
          </div>
        </div>
      </div>
    </header>
  );
}
