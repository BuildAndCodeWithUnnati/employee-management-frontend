import { useState } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import MainLayout from './layouts/MainLayout';

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const onLogin = () => {
    setIsLoggedIn(true);
  };

  const onLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <>
      {isLoggedIn ?
        (<MainLayout onLogout={onLogout}>
          <Dashboard />
        </MainLayout>) :
        <Login onLogin={onLogin} />}

    </>
  );
}

export default App;