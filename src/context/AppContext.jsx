import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Bienvenue sur la plateforme !', isRead: false, time: 'À l\'instant' }
  ]);
  const [members, setMembers] = useState([
    { id: 'MB-001', name: 'Jean Dupont', email: 'jean.dupont@email.com', phone: '+228 90 12 34 56', status: 'Actif', joinDate: '12 Jan 2026', role: 'Client' },
    { id: 'MB-002', name: 'Marie Curie', email: 'marie.curie@email.com', phone: '+228 91 23 45 67', status: 'Actif', joinDate: '05 Fév 2026', role: 'Client' },
    { id: 'MB-003', name: 'Koffi Ahmed', email: 'koffi.ahmed@email.com', phone: '+228 92 34 56 78', status: 'Inactif', joinDate: '20 Mar 2026', role: 'Client' },
    { id: 'MB-004', name: 'Amina Diallo', email: 'amina.diallo@email.com', phone: '+228 93 45 67 89', status: 'Actif', joinDate: '10 Avr 2026', role: 'Client' },
    { id: 'MB-005', name: 'Paul Pogba', email: 'paul.pogba@email.com', phone: '+228 94 56 78 90', status: 'En attente', joinDate: '14 Mai 2026', role: 'Client' },
    { id: 'AG-001', name: 'Admin Système', email: 'admin@microfinance.tg', phone: '+228 00 00 00 00', status: 'Actif', joinDate: '01 Jan 2026', role: 'Admin' },
  ]);

  const [loans, setLoans] = useState([
    { id: 'PR-1020', memberId: 'MB-001', memberName: 'Jean Dupont', amount: 500000, term: '6 mois', interest: '5%', status: 'En cours', nextPayment: '25 Mai 2026' },
    { id: 'PR-1021', memberId: 'MB-004', memberName: 'Amina Diallo', amount: 1200000, term: '12 mois', interest: '4.5%', status: 'En attente', nextPayment: '-' },
  ]);

  const [savings, setSavings] = useState([
    { id: 'TRX-901', memberId: 'MB-001', memberName: 'Jean Dupont', type: 'Dépôt', amount: 150000, date: '15 Mai 2026' },
    { id: 'TRX-902', memberId: 'MB-004', memberName: 'Amina Diallo', type: 'Retrait', amount: -50000, date: '14 Mai 2026' },
    { id: 'TRX-903', memberId: 'MB-003', memberName: 'Koffi Ahmed', type: 'Dépôt', amount: 50000, date: '12 Mai 2026' },
    { id: 'TRX-904', memberId: 'MB-002', memberName: 'Marie Curie', type: 'Dépôt', amount: 85000, date: '10 Mai 2026' },
  ]);

  const addMember = (memberData) => {
    const newId = memberData.role === 'Client' ? `MB-00${members.length + 1}` : `AG-00${members.length + 1}`;
    const newMember = {
      ...memberData,
      id: newId,
      status: memberData.status || 'Actif',
      joinDate: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
    };
    setMembers([newMember, ...members]);
  };

  const updateMember = (id, updatedData) => {
    setMembers(members.map(m => m.id === id ? { ...m, ...updatedData } : m));
  };

  const deleteMember = (id) => {
    setMembers(members.filter(m => m.id !== id));
    // Cascadons la suppression pour simplifier
    setLoans(loans.filter(l => l.memberId !== id));
    setSavings(savings.filter(s => s.memberId !== id));
  };

  const getMemberBalance = (memberId) => {
    const memberSavings = savings.filter(s => s.memberId === memberId && s.status !== 'En attente' && s.status !== 'Rejeté');
    return memberSavings.reduce((total, trx) => total + trx.amount, 0);
  };

  const updateLoanStatus = (id, newStatus) => {
    setLoans(loans.map(l => l.id === id ? { ...l, status: newStatus } : l));
  };

  const updateSavingsStatus = (id, newStatus) => {
    setSavings(savings.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  const addNotification = (message) => {
    const newNotif = {
      id: Date.now(),
      message,
      isRead: false,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications([newNotif, ...notifications]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  return (
    <AppContext.Provider value={{
      members, addMember, updateMember, deleteMember, getMemberBalance, setMembers,
      loans, setLoans, updateLoanStatus,
      savings, setSavings, updateSavingsStatus,
      notifications, addNotification, markNotificationsAsRead
    }}>
      {children}
    </AppContext.Provider>
  );
};
