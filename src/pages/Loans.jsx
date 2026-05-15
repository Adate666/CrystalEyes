import React, { useState } from 'react';
import { Search, Plus, Filter, CheckCircle, XCircle } from 'lucide-react';
import Modal from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import './Loans.css';

export default function Loans() {
  const { loans, updateLoanStatus, addNotification } = useApp();
  const { addToast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [confirmAction, setConfirmAction] = useState(null);

  const filteredLoans = loans.filter(loan => {
    const matchesSearch = loan.memberName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          loan.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || loan.status.toLowerCase().replace(' ', '-') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalDecaisse = loans.filter(l => l.status !== 'Rejeté' && l.status !== 'En attente').reduce((acc, loan) => acc + loan.amount, 0);
  const demandesEnAttente = loans.filter(l => l.status === 'En attente').length;

  const handleApprove = (id, memberName) => {
    updateLoanStatus(id, 'En cours');
    addToast(`Le prêt de ${memberName} a été approuvé.`, 'success');
    addNotification(`Prêt approuvé pour ${memberName} (Réf: ${id})`);
  };

  const handleReject = (id, memberName) => {
    setConfirmAction({ id, memberName });
  };

  const executeReject = () => {
    if (confirmAction) {
      updateLoanStatus(confirmAction.id, 'Rejeté');
      addToast(`Le prêt de ${confirmAction.memberName} a été rejeté.`, 'error');
      addNotification(`Prêt rejeté pour ${confirmAction.memberName} (Réf: ${confirmAction.id})`);
      setConfirmAction(null);
    }
  };

  return (
    <div className="loans-page">
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Gestion des Prêts</h1>
          <p>Suivez et gérez les demandes de crédits.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} />
          Nouveau Prêt
        </button>
      </div>

      <div className="loans-overview grid-3">
        <div className="glass-panel overview-card">
          <p>Total Décaissé</p>
          <h3>{totalDecaisse.toLocaleString('fr-FR')} F</h3>
        </div>
        <div className="glass-panel overview-card">
          <p>Demandes en Attente</p>
          <h3>{demandesEnAttente}</h3>
        </div>
        <div className="glass-panel overview-card">
          <p>Taux de Remboursement</p>
          <h3>94.5%</h3>
        </div>
      </div>

      <div className="loans-content glass-panel mt-4">
        <div className="table-controls">
          <div className="search-bar" style={{ width: '300px' }}>
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Chercher un prêt, un membre..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={18} color="var(--text-secondary)" />
            <select className="select-input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">Tous les statuts</option>
              <option value="en-attente">En attente</option>
              <option value="en-cours">En cours</option>
              <option value="en-retard">En retard</option>
              <option value="rejeté">Rejeté</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Réf. Prêt</th>
                <th>Membre</th>
                <th>Montant</th>
                <th>Durée / Intérêt</th>
                <th>Prochaine Échéance</th>
                <th>Statut</th>
                <th>Décision</th>
              </tr>
            </thead>
            <tbody>
              {filteredLoans.map(loan => (
                <tr key={loan.id}>
                  <td className="font-medium text-primary">{loan.id}</td>
                  <td className="font-medium">{loan.memberName}</td>
                  <td className="font-medium">{loan.amount.toLocaleString('fr-FR')} F</td>
                  <td>{loan.term} ({loan.interest})</td>
                  <td className={loan.status === 'En retard' ? 'text-danger' : ''}>{loan.nextPayment}</td>
                  <td>
                    <span className={`status-badge status-${loan.status.toLowerCase().replace(' ', '-')}`}>
                      {loan.status}
                    </span>
                  </td>
                  <td>
                    {loan.status === 'En attente' ? (
                      <div className="action-buttons">
                        <button className="icon-btn-small success" title="Approuver" onClick={() => handleApprove(loan.id, loan.memberName)}>
                          <CheckCircle size={18} />
                        </button>
                        <button className="icon-btn-small danger" title="Rejeter" onClick={() => handleReject(loan.id, loan.memberName)}>
                          <XCircle size={18} />
                        </button>
                      </div>
                    ) : (
                      <button className="btn-text text-sm">Détails</button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredLoans.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-state">
                    Aucun prêt ne correspond à votre recherche.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={!!confirmAction} onClose={() => setConfirmAction(null)} title="Confirmer le rejet">
        <p style={{ margin: '0 0 1.5rem 0', color: 'var(--text-secondary)' }}>
          Êtes-vous sûr de vouloir rejeter la demande de prêt de <strong>{confirmAction?.memberName}</strong> ? Cette action est irréversible.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button className="btn btn-secondary" onClick={() => setConfirmAction(null)}>Annuler</button>
          <button className="btn btn-primary" style={{ background: 'var(--danger-color)', borderColor: 'var(--danger-color)' }} onClick={executeReject}>
            Oui, rejeter
          </button>
        </div>
      </Modal>
    </div>
  );
}
