import { useState } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Login from './components/Login';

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
      <Dashboard onLogout={onLogout} />: 
      <Login onLogin={onLogin} />};

    </>
  );
}

export default App;