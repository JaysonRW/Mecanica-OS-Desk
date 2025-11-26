import React, { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { ClientPortal } from './components/ClientPortal';
import { AdminPortal } from './components/AdminPortal';
import { AuthSession, UserRole } from './types';
//teste1
function App() {
  const [session, setSession] = useState<AuthSession>({
    user: null,
    role: null,
    isAuthenticated: false
  });

  const handleLogin = (newSession: AuthSession) => {
    setSession(newSession);
  };

  const handleLogout = () => {
    setSession({
      user: null,
      role: null,
      isAuthenticated: false
    });
  };

  if (!session.isAuthenticated) {
    return <LoginScreen onLoginSuccess={handleLogin} />;
  }

  if (session.role === UserRole.ADMIN) {
    return <AdminPortal onLogout={handleLogout} />;
  }

  if (session.role === UserRole.CLIENT && session.user) {
    return <ClientPortal user={session.user} onLogout={handleLogout} />;
  }

  // Fallback
  return <div className="text-white p-10">Erro: Estado inválido. <button onClick={handleLogout}>Reset</button></div>;
}

export default App;