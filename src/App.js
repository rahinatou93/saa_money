import React, { useState } from 'react';
import { CssBaseline } from '@mui/material';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLogin = () => {
    console.log("Connexion réussie");
    setIsAuthenticated(true);
    setShowRegister(false);
  };

  const handleRegister = () => {
    console.log("Inscription réussie");
    // Option 1: Connecter directement après inscription
    setIsAuthenticated(true);
    // Option 2: Retourner à la page de connexion (décommentez si préféré)
    // setShowRegister(false);
  };

  const handleLogout = () => {
    console.log("Déconnexion");
    setIsAuthenticated(false);
    setShowRegister(false);
  };

  const handleShowLogin = () => {
    console.log("Afficher page connexion");
    setShowRegister(false);
  };

  const handleShowRegister = () => {
    console.log("Afficher page inscription");
    setShowRegister(true);
  };

  console.log("État actuel - isAuthenticated:", isAuthenticated, "showRegister:", showRegister);

  return (
    <>
      <CssBaseline />
      {isAuthenticated ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <>
          {showRegister ? (
            <Register 
              onRegister={handleRegister} 
              onLogin={handleShowLogin}
            />
          ) : (
            <Login 
              onLogin={handleLogin} 
              onRegister={handleShowRegister}
            />
          )}
        </>
      )}
    </>
  );
}

export default App;