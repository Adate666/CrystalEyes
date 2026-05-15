import React, { useState } from 'react';
import { ArrowDownCircle, ArrowUpCircle, CreditCard, Banknote, Bitcoin, Building2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/ui/Modal';
import './Client.css';

export default function ClientDashboard() {
  const { savings, setSavings, addNotification } = useApp();
  const { currentUser } = useAuth();
  const { addToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactionType, setTransactionType] = useState('Dépôt'); // 'Dépôt' ou 'Retrait'
  
  const [formData, setFormData] = useState({
    amount: '',
    method: 'Flooz',
    reference: ''
  });

  // Calcul du solde du client connecté
  const myTransactions = savings.filter(s => s.memberId === currentUser?.id);
  const balance = myTransactions.reduce((acc, tx) => {
    // Si c'est en attente, on ne l'ajoute pas au solde réel
    if (tx.status === 'En attente') return acc;
    return acc + tx.amount;
  }, 0);

  const openTransactionModal = (type) => {
    setTransactionType(type);
    setFormData({ amount: '', method: 'Flooz', reference: '' });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amountVal = parseFloat(formData.amount);
    
    if (transactionType === 'Retrait' && amountVal > balance) {
      addToast("Fonds insuffisants pour ce retrait.", 'error');
      return;
    }

    const newTx = {
      id: `TRX-${Date.now().toString().slice(-4)}`,
      memberId: currentUser.id,
      memberName: currentUser.name,
      type: transactionType,
      amount: transactionType === 'Dépôt' ? amountVal : -amountVal,
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
      method: formData.method,
      status: 'En attente'
    };

    setSavings([newTx, ...savings]);
    addNotification(`Nouvelle demande de ${transactionType} de ${currentUser.name} (${amountVal} F via ${formData.method})`);
    addToast(`Votre demande de ${transactionType} a été envoyée. Elle est en attente de validation.`, 'success');
    setIsModalOpen(false);
  };

  return (
    <div className="client-dashboard">
      <div className="client-header-card glass-panel">
        <div>
          <p className="text-sm">Solde Disponible</p>
          <h1 className="client-balance">{balance.toLocaleString('fr-FR')} F</h1>
        </div>
        <div className="client-actions">
          <button className="btn btn-secondary" onClick={() => openTransactionModal('Retrait')}>
            <ArrowUpCircle size={20} /> Retrait
          </button>
          <button className="btn btn-primary" onClick={() => openTransactionModal('Dépôt')}>
            <ArrowDownCircle size={20} /> Dépôt
          </button>
        </div>
      </div>

      <div className="client-transactions glass-panel mt-4">
        <h3>Historique des Transactions</h3>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Moyen</th>
                <th>Montant</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {myTransactions.map(tx => (
                <tr key={tx.id}>
                  <td>{tx.date}</td>
                  <td className="font-medium">{tx.type}</td>
                  <td>{tx.method || 'Guichet'}</td>
                  <td className={`font-medium ${tx.amount > 0 ? 'text-success' : 'text-danger'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('fr-FR')} F
                  </td>
                  <td>
                    <span className={`status-badge ${tx.status === 'En attente' ? 'status-en-attente' : (tx.amount > 0 ? 'status-approuvé' : 'status-inactif')}`}>
                      {tx.status || 'Complété'}
                    </span>
                  </td>
                </tr>
              ))}
              {myTransactions.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">Aucune transaction trouvée.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Demande de ${transactionType}`}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div className="payment-methods">
            <label className={`method-card ${formData.method === 'Flooz' ? 'active' : ''}`} onClick={() => setFormData({...formData, method: 'Flooz'})}>
              <Banknote size={24} /> <span>Flooz</span>
            </label>
            <label className={`method-card ${formData.method === 'YAS' ? 'active' : ''}`} onClick={() => setFormData({...formData, method: 'YAS'})}>
              <CreditCard size={24} /> <span>YAS</span>
            </label>
            <label className={`method-card ${formData.method === 'Virement' ? 'active' : ''}`} onClick={() => setFormData({...formData, method: 'Virement'})}>
              <Building2 size={24} /> <span>Banque</span>
            </label>
            <label className={`method-card ${formData.method === 'Crypto' ? 'active' : ''}`} onClick={() => setFormData({...formData, method: 'Crypto'})}>
              <Bitcoin size={24} /> <span>Crypto</span>
            </label>
          </div>

          <div className="input-group mt-2">
            <label className="input-label">Montant (F CFA)</label>
            <input type="number" min="1000" className="input-field" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} placeholder="Ex: 50000" />
          </div>

          <div className="input-group">
            <label className="input-label">Référence / Numéro de téléphone</label>
            <input type="text" className="input-field" required value={formData.reference} onChange={e => setFormData({...formData, reference: e.target.value})} placeholder="N° de compte ou Numéro" />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
            Valider la demande
          </button>
        </form>
      </Modal>
    </div>
  );
}
