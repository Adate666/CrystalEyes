# 🏦 Application de Gestion de Microfinance (v2.0)

Une application web moderne, complète et interactive développée avec React pour la gestion d'une institution de microfinance. Elle inclut une vitrine publique, un espace client sécurisé et un tableau de bord complet d'administration.

---

## ✨ Fonctionnalités Principales

L'application est divisée en trois grands environnements :

### 1. Espace Public (Vitrine)
- **Landing Page Premium** : Une page d'accueil moderne avec un design "Glassmorphism" et des dégradés "Algo-Cyan".
- **Page de Contact** : Formulaire fonctionnel simulant la prise de contact.
- **Portail de Connexion** : Modale permettant la redirection intelligente selon le rôle de l'utilisateur (Client vs Admin).

### 2. Espace Client (`/client`)
- **Tableau de Bord Personnalisé** : Affichage en temps réel du solde disponible (uniquement calculé sur les transactions validées).
- **Historique des Opérations** : Suivi des dépôts et retraits avec statut.
- **Initiation de Transactions** : Possibilité de demander un retrait ou un dépôt via plusieurs moyens :
  - 💸 Flooz
  - 📱 YAS (Moov/Togocel)
  - 🏦 Virement Bancaire
  - 🪙 Crypto (USDT/BTC)

### 3. Espace Administration (`/app`)
- **Tableau de Bord Global** : Aperçu de l'épargne totale, des prêts en cours, et des transactions récentes.
- **Gestion des Membres** : Création, édition, et suppression d'utilisateurs (Clients, Agents, Administrateurs).
- **Gestion des Prêts** : Liste des demandes de crédits, filtres par statut, avec boutons d'approbation et de rejet sécurisés par confirmation.
- **Validation de l'Épargne** : Interface pour accepter ou rejeter les demandes de dépôts/retraits initiées par les clients depuis leur espace personnel.
- **Système de Notification Globale** : Un centre de notification ("Cloche") enregistrant chaque action importante et un système de **Toasts** personnalisés pour le retour d'expérience utilisateur (UX).

---

## 🛠️ Stack Technique

- **Framework** : [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Routage** : `react-router-dom` (gestion stricte des routes publiques/privées).
- **Stylisation** : Vanilla CSS exclusif avec l'utilisation poussée des variables CSS (`index.css`), d'animations fluides et de l'effet "Glassmorphism".
- **Icônes** : `lucide-react`.
- **Graphiques** : `recharts` (pour les courbes de statistiques).
- **State Management** : Context API (`AppContext` pour la base de données mémoire, `AuthContext` pour les sessions, `ToastContext` pour les alertes).

---

## 🚀 Installation & Lancement

1. **Cloner ou récupérer le projet**
2. **Installer les dépendances** :
   ```bash
   npm install
   ```
3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```
4. Ouvrir le navigateur sur `http://localhost:5173/`

---

## 🔐 Identifiants de Test (Démo)

La base de données tourne en mémoire. Un faux système d'authentification a été codé pour vous permettre de tester les environnements. *Le mot de passe importe peu (tapez "1234" par exemple).*

**Accès Administrateur / Agent** :
- **Email** : `admin@microfinance.tg`

**Accès Client** :
- **Email** : `jean.dupont@email.com` (ou tout autre email listé dans la vue Membres).

---

## 📁 Architecture du Projet

```text
src/
├── components/          
│   ├── client/          # Composants de l'espace Client (ClientLayout)
│   ├── layout/          # Composants de structure (Header, Sidebar, PublicLayout)
│   └── ui/              # Composants réutilisables (Modal)
├── context/             
│   ├── AppContext.jsx   # Base de données et état global (Members, Loans, Savings)
│   ├── AuthContext.jsx  # Gestion de session (Login, Logout)
│   └── ToastContext.jsx # Système d'alertes flottantes
├── pages/
│   ├── public/          # Pages de la vitrine (Home, Contact)
│   ├── client/          # Pages Client (ClientDashboard)
│   └── ...              # Pages d'administration (Dashboard, Members, Loans, Savings)
├── App.jsx              # Configuration du routage
└── index.css            # Design System global (Couleurs, Polices, Glassmorphism)
```

---

## 🔮 Évolutions Futures
Cette application est actuellement un **MVP / Proof of Concept**. Les futures étapes pour passer en production :
1. **Intégration d'un Backend (API)** : Remplacer l'état initial du contexte par des appels vers une base de données réelle (ex: Node.js, Firebase ou Supabase).
2. **Authentification Sécurisée** : Remplacer le "Mock" par l'implémentation de JWT (JSON Web Tokens).
3. **Graphiques Dynamiques** : Relier les données des graphiques du Dashboard aux vraies dates de l'API.
