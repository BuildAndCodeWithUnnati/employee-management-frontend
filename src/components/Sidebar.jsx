import '../css/Sidebar.css';
import {
    LayoutDashboard,
    Users,
    UserPlus,
    Settings
} from 'lucide-react';

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>Employee</h2>
                <h2>Management</h2>
            </div>

            <nav className="sidebar-nav">

                <a href="#" className="nav-item active">
                    <LayoutDashboard size={20} />
                    Dashboard
                </a>

                <a href="#" className="nav-item">
                    <Users size={20} />
                    Employees
                </a>

                <a href="#" className="nav-item">
                    <UserPlus size={20} />
                    Add Employee
                </a>

                <a href="#" className="nav-item">
                    <Settings size={20} />
                    Settings
                </a>

            </nav>
        </aside>
    );
}

export default Sidebar;