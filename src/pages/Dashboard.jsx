import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, TrendingUp, CreditCard, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';
import './Dashboard.css';

const chartData = [
  { name: 'Jan', prets: 4000, epargnes: 2400 },
  { name: 'Fév', prets: 3000, epargnes: 1398 },
  { name: 'Mar', prets: 2000, epargnes: 9800 },
  { name: 'Avr', prets: 2780, epargnes: 3908 },
  { name: 'Mai', prets: 1890, epargnes: 4800 },
  { name: 'Juin', prets: 2390, epargnes: 3800 },
];

export default function Dashboard() {
  const { members, loans, savings } = useApp();
  const navigate = useNavigate();

  const activeClients = members.filter(m => m.role === 'Client' && m.status === 'Actif').length;
  
  const totalLoans = loans.reduce((acc, loan) => acc + loan.amount, 0);
  const totalSavings = savings.reduce((acc, trx) => acc + trx.amount, 0);
  
  const lateLoans = loans.filter(l => l.status === 'En retard').reduce((acc, loan) => acc + loan.amount, 0);

  // Take the 4 most recent savings transactions
  const recentTransactions = savings.slice(0, 4);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Bonjour, Admin 👋</h1>
          <p>Voici un aperçu des activités d'aujourd'hui.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--secondary-color)' }}>
            <Users size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Clients Actifs</p>
            <h3 className="stat-value">{activeClients}</h3>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success-color)' }}>
            <CreditCard size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Prêts en Cours</p>
            <h3 className="stat-value">{totalLoans.toLocaleString('fr-FR')} F</h3>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Épargne Totale</p>
            <h3 className="stat-value">{totalSavings.toLocaleString('fr-FR')} F</h3>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)' }}>
            <Activity size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Prêts en Retard</p>
            <h3 className="stat-value">{lateLoans.toLocaleString('fr-FR')} F</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="chart-section glass-panel">
          <div className="section-header">
            <h3>Évolution Financière</h3>
            <select className="select-input">
              <option>Cette Année</option>
              <option>Ce Mois</option>
            </select>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPrets" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEpargnes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--secondary-color)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--secondary-color)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface-color)', borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="prets" stroke="var(--primary-color)" fillOpacity={1} fill="url(#colorPrets)" />
                <Area type="monotone" dataKey="epargnes" stroke="var(--secondary-color)" fillOpacity={1} fill="url(#colorEpargnes)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="transactions-section glass-panel">
          <div className="section-header">
            <h3>Dernières Transactions Épargne</h3>
            <button className="btn-text" onClick={() => navigate('/app/epargnes')}>Voir tout</button>
          </div>
          <div className="transaction-list">
            {recentTransactions.map(tx => (
              <div key={tx.id} className="transaction-item">
                <div className="tx-info">
                  <div className="tx-avatar">{tx.memberName.charAt(0)}</div>
                  <div>
                    <h4>{tx.memberName}</h4>
                    <p>{tx.type}</p>
                  </div>
                </div>
                <div className="tx-details">
                  <span className={`tx-amount ${tx.amount > 0 ? 'positive' : 'negative'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('fr-FR')} F
                  </span>
                  <span className="tx-date">{tx.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
