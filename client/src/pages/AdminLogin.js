import React, { useState } from 'react';
import { loginUser } from '../api';
import { useNavigate, Link } from 'react-router-dom';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await loginUser({ email, password });
            const { user, token } = res.data;
            if (user?.role !== 'admin') {
                return alert('Admin account required');
            }
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            navigate('/admin');
        } catch (err) {
            alert(err?.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div>
            <h1>Admin Login</h1>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="submit">Login</button>
            </form>
            <p style={{ marginTop: 12, textAlign: 'center' }}>
                <Link 
                    to="/forgot-password" 
                    style={{ 
                        color: '#667eea', 
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        fontWeight: '600'
                    }}
                    onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                    onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                    Forgot Password?
                </Link>
            </p>
            <p style={{ marginTop: 12, textAlign: 'center' }}>
                Don&apos;t have an admin account? <Link to="/admin-register">Register here</Link>
            </p>
        </div>
    );
};

export default AdminLogin;


