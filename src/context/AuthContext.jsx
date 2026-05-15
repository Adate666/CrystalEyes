import React, { createContext, useContext, useState } from 'react';
import { useApp } from './AppContext';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const { members } = useApp();
  const { addToast } = useToast();

  const login = (email, password) => {
    // Dans un vrai système, on vérifierait le mot de passe via l'API.
    // Ici on fait un mock basique : on cherche le membre par email.
    const user = members.find(m => m.email.toLowerCase() === email.toLowerCase());
    
    if (user) {
      setCurrentUser(user);
      addToast(`Bienvenue, ${user.name} !`, 'success');
      return user;
    } else {
      addToast('Email ou mot de passe incorrect.', 'error');
      return null;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    addToast('Vous avez été déconnecté.', 'info');
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
