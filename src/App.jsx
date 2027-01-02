
import { useState } from 'react';
import './App.css';
import AppRoutes from './routes/AppRoutes';

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem('isLoggedIn') === 'true'
    );

    const onLogin = () => {
        setIsLoggedIn(true);
        localStorage.setItem('isLoggedIn', 'true');
    };

    const onLogout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem('isLoggedIn');
    };

    return (
        <AppRoutes
            isLoggedIn={isLoggedIn}
            onLogin={onLogin}
            onLogout={onLogout}
        />
    );
}

export default App;