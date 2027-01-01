import '../css/Login.css';
import { LockKeyhole, Mail, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

function Login({ onLogin }) {
    const [role, setRole] = useState('Employee');
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="login-container">

            <div className="login-card">

                <div className="login-header">
                    <h1>Employee Management</h1>
                    <p>Welcome back! Please login to your account.</p>
                </div>

                <form className="login-form">

                    {/* Email Address */}
                    <div className="form-group">
                        <label>Email Address</label>

                        <div className="input-wrapper">
                            <Mail size={18} />

                            <input
                                type="email"
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="form-group">
                        <label>Password</label>

                        <div className="input-wrapper">
                            <LockKeyhole size={18} />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => {
                                    setShowPassword(!showPassword);
                                    console.log("showpassword value:", showPassword)
                                }}>
                                {showPassword ?
                                    (<EyeOff size={18} />) :
                                    (<Eye size={18} />)}
                            </button>
                        </div>
                        <div className="forgot-password">
                            <a href="#">Forgot Password?</a>
                        </div>
                    </div>

                    {/* Role Selection */}
                    <div className="form-group">
                        <label>Login As</label>

                        <div className="role-toggle">
                            <span className={role === 'Admin' ? 'selected' : ''}>
                                Admin
                            </span>

                            <button
                                type="button"
                                className={`toggle-switch ${role === 'Employee' ? 'employee' : ''}`}
                                onClick={() => {
                                    const updateRole = role === 'Admin' ? 'Employee' : 'Admin';
                                    setRole(updateRole);
                                    console.log("Switch value updated to: ", updateRole);
                                }}
                                aria-label={`Switch role. Current role: ${role}`}
                            >
                                <span className="toggle-circle"></span>
                            </button>

                            <span className={role === 'Employee' ? 'selected' : ''}>
                                Employee
                            </span>
                        </div>
                    </div>

                    {/* Login Button */}
                    <button type="submit" className="login-btn" onClick={onLogin}>
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;