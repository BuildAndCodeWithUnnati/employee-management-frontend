import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../App.css';
import { Outlet } from 'react-router';

function MainLayout({ onLogout }) {
    return (
        <div className="app-container">
            <Sidebar />

            <div className="main-section">
                <Header onLogout={onLogout} />

                <main className="main-content">
                     <Outlet />
                </main>

                <Footer />
            </div>
        </div>
    );
}

export default MainLayout;