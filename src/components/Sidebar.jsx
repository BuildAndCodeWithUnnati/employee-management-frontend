import '../css/Sidebar.css';

function Sidebar(){
 return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>Employee</h2>
                <h2>Management</h2>
            </div>

            <nav className="sidebar-nav">

                <a href="#" className="nav-item active">
                    <span>🏠</span>
                    Dashboard
                </a>

                <a href="#" className="nav-item">
                    <span>👥</span>
                    Employees
                </a>

                <a href="#" className="nav-item">
                    <span>➕</span>
                    Add Employee
                </a>

                <a href="#" className="nav-item">
                    <span>⚙️</span>
                    Settings
                </a>

            </nav>

            <div className="sidebar-footer">
                <p>© 2027 Employee Management</p>
                <p>All rights reserved.</p>
            </div>

        </aside>
    );
}

export default Sidebar;