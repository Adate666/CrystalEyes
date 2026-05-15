import React, { useState } from 'react';
import { Search, CheckCircle, XCircle } from 'lucide-react';
import Modal from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import './Savings.css';

export default function Savings() {
  const { savings, updateSavingsStatus, addNotification } = useApp();
  const { addToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmAction, setConfirmAction] = useState(null);

  const filteredSavings = savings.filter(tx => 
    tx.memberName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tx.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const approvedSavings = savings.filter(tx => tx.status !== 'En attente' && tx.status !== 'Rejeté');
  const totalEpargne = approvedSavings.reduce((acc, tx) => acc + tx.amount, 0);
  const totalDepots = approvedSavings.filter(tx => tx.amount > 0).reduce((acc, tx) => acc + tx.amount, 0);
  const totalRetraits = approvedSavings.filter(tx => tx.amount < 0).reduce((acc, tx) => acc + tx.amount, 0);

  const handleApprove = (id, memberName, type) => {
    updateSavingsStatus(id, 'Complété');
    addToast(`La demande de ${type} de ${memberName} a été validée.`, 'success');
    addNotification(`${type} validé pour ${memberName}`);
  };

  const handleReject = (id, memberName, type) => {
    setConfirmAction({ id, memberName, type });
  };

  const executeReject = () => {
    if (confirmAction) {
      updateSavingsStatus(confirmAction.id, 'Rejeté');
      addToast(`La demande de ${confirmAction.type} a été rejetée.`, 'error');
      addNotification(`${confirmAction.type} rejeté pour ${confirmAction.memberName}`);
      setConfirmAction(null);
    }
  };

  return (
    <div className="savings-page">
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Épargnes et Transactions</h1>
          <p>Validez les demandes des clients et gérez les flux financiers.</p>
        </div>
      </div>

      <div className="loans-overview grid-3">
        <div className="glass-panel overview-card">
          <p>Épargne Totale</p>
          <h3 style={{ color: 'var(--secondary-color)' }}>{totalEpargne.toLocaleString('fr-FR')} F</h3>
        </div>
        <div className="glass-panel overview-card">
          <p>Total Dépôts Validés</p>
          <h3 style={{ color: 'var(--success-color)' }}>+ {totalDepots.toLocaleString('fr-FR')} F</h3>
        </div>
        <div className="glass-panel overview-card">
          <p>Total Retraits Validés</p>
          <h3 style={{ color: 'var(--danger-color)' }}>{totalRetraits.toLocaleString('fr-FR')} F</h3>
        </div>
      </div>

      <div className="loans-content glass-panel mt-4">
        <div className="table-controls">
          <div className="search-bar" style={{ width: '300px' }}>
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Chercher un membre, une TRX..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Réf. TRX</th>
                <th>Membre</th>
                <th>Type</th>
                <th>Moyen</th>
                <th>Montant</th>
                <th>Date</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSavings.map(tx => (
                <tr key={tx.id}>
                  <td className="text-sm">{tx.id}</td>
                  <td className="font-medium">{tx.memberName}</td>
                  <td>
                    <span className={`status-badge ${tx.type === 'Dépôt' ? 'status-approuvé' : 'status-inactif'}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className="text-sm">{tx.method || 'Guichet'}</td>
                  <td className={`font-medium ${tx.amount > 0 ? 'text-success' : 'text-danger'}`}>
                    {tx.amount > 0 ? '+' : ''} {tx.amount.toLocaleString('fr-FR')} F
                  </td>
                  <td>{tx.date}</td>
                  <td>
                    <span className={`status-badge ${tx.status === 'En attente' ? 'status-en-attente' : (tx.status === 'Rejeté' ? 'status-inactif' : 'status-approuvé')}`}>
                      {tx.status || 'Complété'}
                    </span>
                  </td>
                  <td>
                    {tx.status === 'En attente' ? (
                      <div className="action-buttons">
                        <button className="icon-btn-small success" title="Valider" onClick={() => handleApprove(tx.id, tx.memberName, tx.type)}>
                          <CheckCircle size={18} />
                        </button>
                        <button className="icon-btn-small danger" title="Rejeter" onClick={() => handleReject(tx.id, tx.memberName, tx.type)}>
                          <XCircle size={18} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Traité</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={!!confirmAction} onClose={() => setConfirmAction(null)} title="Confirmer le rejet">
        <p style={{ margin: '0 0 1.5rem 0', color: 'var(--text-secondary)' }}>
          Êtes-vous sûr de vouloir rejeter la demande de <strong>{confirmAction?.type}</strong> de <strong>{confirmAction?.memberName}</strong> ? Cette action est irréversible.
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
