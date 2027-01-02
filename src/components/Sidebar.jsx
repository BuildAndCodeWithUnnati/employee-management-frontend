
import '../css/Sidebar.css';
import { NavLink } from 'react-router';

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

                <NavLink to="/dashboard" className="nav-item">
                    <LayoutDashboard size={20} />
                    Dashboard
                </NavLink>

                <NavLink to="/employees" end className="nav-item">
                    <Users size={20} />
                    Employees
                </NavLink>

                <NavLink to="/employees/add" className="nav-item">
                    <UserPlus size={20} />
                    Add Employee
                </NavLink>

                <NavLink to="/settings" className="nav-item">
                    <Settings size={20} />
                    Settings
                </NavLink>

            </nav>
        </aside>
    );
}

export default Sidebar;
