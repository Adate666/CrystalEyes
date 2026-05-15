import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import Layout from './components/layout/Layout';
import ClientLayout from './components/client/ClientLayout';

// Public Pages
import Home from './pages/public/Home';
import Contact from './pages/public/Contact';

// Admin Pages
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import Loans from './pages/Loans';
import Savings from './pages/Savings';

// Client Pages
import ClientDashboard from './pages/client/ClientDashboard';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // Si l'utilisateur est client, on le renvoie vers /client, sinon /app
    return <Navigate to={currentUser.role === 'Client' ? "/client" : "/app"} replace />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Espace Public */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="contact" element={<Contact />} />
      </Route>

      {/* Espace Privé (Admin / Agent) */}
      <Route path="/app" element={<ProtectedRoute allowedRoles={['Admin', 'Agent']}><Layout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="membres" element={<Members />} />
        <Route path="prets" element={<Loans />} />
        <Route path="epargnes" element={<Savings />} />
        <Route path="parametres" element={
          <div className="glass-panel">
            <h2>Paramètres</h2><p>Configuration de l'application.</p>
          </div>
        } />
      </Route>

      {/* Espace Privé (Client) */}
      <Route path="/client" element={<ProtectedRoute allowedRoles={['Client']}><ClientLayout /></ProtectedRoute>}>
        <Route index element={<ClientDashboard />} />
      </Route>
      
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppProvider>
          <AuthProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </AuthProvider>
        </AppProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
