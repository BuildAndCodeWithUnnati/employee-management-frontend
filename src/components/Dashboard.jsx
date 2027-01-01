import Sidebar from './Sidebar';
import Header from './Header';

function Dashboard({ onLogout }) {
    return (
        <div className="app-container">

            <Sidebar />

            <main className="main-content">

                <Header onLogout={onLogout} />

                <h1>Employee Management Dashboard</h1>

            </main>

        </div>
    );
}
export default Dashboard;