import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../App.css';

function MainLayout({ children, onLogout }) {
    return (
        <div className="app-container">
            <Sidebar />

            <div className="main-section">
                <Header onLogout={onLogout} />

                <main className="main-content">
                    {children}
                </main>

                <Footer />
            </div>
        </div>
    );
}

export default MainLayout;