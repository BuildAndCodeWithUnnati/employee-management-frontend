
import '../css/Dashboard.css';
import {
    Users,
    UserCheck,
    Building2,
    UserPlus
} from 'lucide-react';

function Dashboard() {
    return (
        <div className="dashboard-page">

            <div className="dashboard-stats">

                {/* Total Employees */}
                <div className="stat-card">
                    <Users />
                    <h2>0</h2>
                    <p>Total Employees</p>
                </div>

                {/* Active Employees */}
                <div className="stat-card">
                    <UserCheck />
                    <h2>0</h2>
                    <p>Active Employees</p>
                </div>

                {/* Departments */}
                <div className="stat-card">
                    <Building2 />
                    <h2>0</h2>
                    <p>Departments</p>
                </div>

                {/* New This Month */}
                <div className="stat-card">
                    <UserPlus />
                    <h2>0</h2>
                    <p>New This Month</p>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;
