import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import Modal from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import './Members.css';

export default function Members() {
  const { members, addMember, updateMember, deleteMember, getMemberBalance } = useApp();
  const { addToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Client'
  });

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          member.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || member.role.toLowerCase() === roleFilter.toLowerCase();
    return matchesSearch && matchesRole;
  });

  const openNewMemberModal = () => {
    setFormData({ name: '', email: '', phone: '', role: 'Client' });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleEdit = (member) => {
    setFormData({
      name: member.name,
      email: member.email,
      phone: member.phone,
      role: member.role
    });
    setEditingId(member.id);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateMember(editingId, formData);
      addToast(`Les informations de ${formData.name} ont été mises à jour.`, 'success');
    } else {
      addMember(formData);
      addToast(`Nouvel utilisateur ${formData.name} créé avec succès.`, 'success');
    }
    setFormData({ name: '', email: '', phone: '', role: 'Client' });
    setEditingId(null);
    setIsModalOpen(false);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur ${name} ? Toutes ses données associées seront perdues.`)) {
      deleteMember(id);
      addToast(`Utilisateur ${name} supprimé.`, 'error');
    }
  };

  return (
    <div className="members-page">
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Utilisateurs & Membres</h1>
          <p>Gérez les clients, les agents et les administrateurs.</p>
        </div>
        <button className="btn btn-primary" onClick={openNewMemberModal}>
          <Plus size={18} />
          Nouvel Utilisateur
        </button>
      </div>

      <div className="members-content glass-panel">
        <div className="table-controls">
          <div className="search-bar" style={{ width: '350px' }}>
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Rechercher par nom, ID..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <select className="select-input" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
              <option value="all">Tous les rôles</option>
              <option value="client">Clients / Membres</option>
              <option value="agent">Agents de crédit</option>
              <option value="admin">Administrateurs</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Utilisateur</th>
                <th>Contact</th>
                <th>Rôle</th>
                <th>Solde Épargne</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map(member => (
                <tr key={member.id}>
                  <td className="font-medium">{member.id}</td>
                  <td>
                    <div className="member-cell">
                      <div className="member-avatar">{member.name.charAt(0)}</div>
                      <div className="member-info">
                        <span className="font-medium">{member.name}</span>
                        <span className="text-sm">{member.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>{member.phone}</td>
                  <td>
                    <span className="text-sm" style={{ fontWeight: 600, color: 'var(--primary-color)' }}>
                      {member.role}
                    </span>
                  </td>
                  <td className="font-medium text-success" style={{ color: 'var(--success-color)' }}>
                    {member.role === 'Client' ? `${getMemberBalance(member.id).toLocaleString('fr-FR')} F` : '-'}
                  </td>
                  <td>
                    <span className={`status-badge status-${member.status.toLowerCase().replace(' ', '-')}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="icon-btn-small" title="Modifier" onClick={() => handleEdit(member)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="icon-btn-small danger" title="Supprimer" onClick={() => handleDelete(member.id, member.name)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-state">
                    Aucun utilisateur trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? "Modifier l'Utilisateur" : "Ajouter un Utilisateur"}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="input-group">
            <label className="input-label">Nom Complet</label>
            <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Ex: Jean Dupont" />
          </div>
          <div className="input-group">
            <label className="input-label">Email</label>
            <input type="email" className="input-field" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="Ex: jean@email.com" />
          </div>
          <div className="input-group">
            <label className="input-label">Téléphone</label>
            <input type="text" className="input-field" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+228 90 00 00 00" />
          </div>
          <div className="input-group">
            <label className="input-label">Rôle</label>
            <select className="input-field" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="Client">Client / Membre</option>
              <option value="Agent">Agent de crédit</option>
              <option value="Admin">Administrateur</option>
            </select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Annuler</button>
            <button type="submit" className="btn btn-primary">{editingId ? "Enregistrer" : "Créer l'utilisateur"}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
