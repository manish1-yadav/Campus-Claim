import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        // Redirect to home page instead of reload to avoid race conditions
        window.location.href = '/';
    };

    return (
        <nav style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: '12px 20px', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <Link 
                    to="/"
                    style={{
                        color: 'white',
                        textDecoration: 'none',
                        padding: '8px 12px',
                        borderRadius: '5px',
                        fontWeight: 'bold',
                        transition: 'background-color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                    🏠 Home
                </Link>
                {user?.role !== 'admin' && (
                    <>
                        <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
                        <Link 
                            to="/report-lost"
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                padding: '8px 12px',
                                borderRadius: '5px',
                                transition: 'background-color 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                             Report Lost
                        </Link>
                        <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
                        <Link 
                            to="/report-found"
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                padding: '8px 12px',
                                borderRadius: '5px',
                                transition: 'background-color 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                             Report Found
                        </Link>
                    </>
                )}
                <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
                <Link 
                    to="/items"
                    style={{
                        color: 'white',
                        textDecoration: 'none',
                        padding: '8px 12px',
                        borderRadius: '5px',
                        transition: 'background-color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                     Browse Items
                </Link>
                {user?.role === 'admin' && (
                    <>
                        <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
                        <Link 
                            to="/admin"
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                padding: '8px 12px',
                                borderRadius: '5px',
                                transition: 'background-color 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                             Admin Dashboard
                        </Link>
                    </>
                )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {user ? (
                    <>
                        <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '10px',
                            padding: '8px 15px',
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '20px',
                            border: '1px solid rgba(255, 255, 255, 0.3)'
                        }}>
                            <span style={{ 
                                fontSize: '16px',
                                fontWeight: 'bold',
                                color: 'white',
                                textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                            }}>
                                👤 {user.name}
                            </span>
                            {user.role === 'admin' && (
                                <span style={{
                                    fontSize: '12px',
                                    backgroundColor: '#ff9800',
                                    color: 'white',
                                    padding: '2px 8px',
                                    borderRadius: '10px',
                                    fontWeight: 'bold'
                                }}>
                                    ADMIN
                                </span>
                            )}
                        </div>
                        <button 
                            onClick={handleLogout}
                            style={{
                                padding: '8px 20px',
                                backgroundColor: user?.role === 'admin' ? '#ff5722' : '#f44336',
                                color: 'white',
                                border: 'none',
                                borderRadius: '20px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                fontSize: '14px',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = user?.role === 'admin' ? '#e64a19' : '#d32f2f';
                                e.target.style.transform = 'scale(1.05)';
                                e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = user?.role === 'admin' ? '#ff5722' : '#f44336';
                                e.target.style.transform = 'scale(1)';
                                e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
                            }}
                        >
                            {user?.role === 'admin' ? '👑' : '🚪'} 
                            {user?.role === 'admin' ? 'Admin Logout' : 'Logout'}
                        </button>
                    </>
                ) : (
                    <>
                        <Link 
                            to="/login"
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                padding: '8px 15px',
                                borderRadius: '5px',
                                transition: 'background-color 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                            User Login
                        </Link>
                        <span style={{ color: 'white' }}>|</span>
                        <Link 
                            to="/admin-login"
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                padding: '8px 15px',
                                borderRadius: '5px',
                                transition: 'background-color 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                            Admin Login
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
