import { Routes, Route, Navigate } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import AddEmployee from "../pages/AddEmployee";
import Employee from "../pages/Employee";
import Settings from "../pages/Settings";

function AppRoutes({ isLoggedIn, onLogin, onLogout }) {
    return (
        <Routes>
            {/* default route */}
            <Route path="/login"
                element={isLoggedIn ?
                    <Navigate to="/dashboard" replace /> :
                    <Login onLogin={onLogin} />} />

            {isLoggedIn ?
                (<Route element={<MainLayout onLogout={onLogout} />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/employees" element={<Employee />} />
                    <Route path="/employees/add" element={<AddEmployee />} />
                    <Route path="/settings" element={<Settings />} />
                </Route>) :
                null}

            {/* Invalid url route */}
            <Route path="*" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />} />
        </Routes>
    )
}
export default AppRoutes;