import '../css/Header.css';

function Header(){
return (
        <header className="dashboard-header">

            <div className="header-welcome">
                <h2>Welcome back, Unnati!</h2>
                <p>Here's what's happening with your employees today.</p>
            </div>

            <div className="header-actions">

                <button className="notification-btn">
                    🔔
                </button>

                <div className="profile-section">
                    <div className="profile-avatar">
                        U
                    </div>

                    <div className="profile-info">
                        <h4>Unnati Chauhan</h4>
                        <p>Administrator</p>
                    </div>
                </div>

            </div>

        </header>
    );
}
export default Header;