import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../api';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [resetToken, setResetToken] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        setResetToken('');

        try {
            const res = await forgotPassword({ email });
            setMessage(res.data.message);
            // In development, show the token
            if (res.data.resetToken) {
                setResetToken(res.data.resetToken);
            }
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to process request');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px'
        }}>
            <div style={{
                background: 'white',
                padding: '40px',
                borderRadius: '20px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                maxWidth: '450px',
                width: '100%'
            }}>
                <h1 style={{
                    textAlign: 'center',
                    marginBottom: '10px',
                    color: '#1e40af',
                    fontSize: '2rem',
                    fontWeight: '700'
                }}>Forgot Password</h1>
                <p style={{
                    textAlign: 'center',
                    color: '#64748b',
                    marginBottom: '30px',
                    fontSize: '0.95rem'
                }}>
                    Enter your email address and we'll send you a password reset token.
                </p>

                {message && (
                    <div style={{
                        padding: '15px',
                        borderRadius: '10px',
                        marginBottom: '20px',
                        backgroundColor: '#d1fae5',
                        border: '1px solid #6ee7b7',
                        color: '#065f46'
                    }}>
                        <p style={{ margin: 0, fontWeight: '600' }}>{message}</p>
                        {resetToken && (
                            <div style={{
                                marginTop: '15px',
                                padding: '12px',
                                backgroundColor: '#fef3c7',
                                borderRadius: '8px',
                                border: '1px solid #fcd34d'
                            }}>
                                <p style={{ margin: '0 0 8px 0', fontWeight: '600', fontSize: '0.9rem' }}>
                                    Development Token (copy this):
                                </p>
                                <code style={{
                                    display: 'block',
                                    padding: '8px',
                                    backgroundColor: 'white',
                                    borderRadius: '5px',
                                    fontSize: '0.85rem',
                                    wordBreak: 'break-all',
                                    color: '#1e40af',
                                    fontWeight: '600'
                                }}>{resetToken}</code>
                                <p style={{ margin: '10px 0 0 0', fontSize: '0.85rem', color: '#92400e' }}>
                                    Use this token on the reset password page.
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {error && (
                    <div style={{
                        padding: '15px',
                        borderRadius: '10px',
                        marginBottom: '20px',
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                        color: '#991b1b'
                    }}>
                        <p style={{ margin: 0, fontWeight: '600' }}>{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            fontWeight: '600',
                            color: '#475569',
                            fontSize: '0.95rem'
                        }}>
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                borderRadius: '10px',
                                border: '2px solid #e2e8f0',
                                fontSize: '1rem',
                                transition: 'border-color 0.2s',
                                boxSizing: 'border-box'
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '14px',
                            borderRadius: '10px',
                            border: 'none',
                            background: loading ? '#94a3b8' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            fontSize: '1rem',
                            fontWeight: '700',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s',
                            marginBottom: '20px',
                            boxShadow: loading ? 'none' : '0 4px 15px rgba(102, 126, 234, 0.4)'
                        }}
                        onMouseEnter={(e) => {
                            if (!loading) {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!loading) {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                            }
                        }}
                    >
                        {loading ? 'Sending...' : 'Send Reset Token'}
                    </button>
                </form>

                <div style={{ textAlign: 'center' }}>
                    <Link
                        to="/login"
                        style={{
                            color: '#667eea',
                            textDecoration: 'none',
                            fontWeight: '600',
                            fontSize: '0.95rem'
                        }}
                        onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                    >
                        Back to Login
                    </Link>
                </div>

                {resetToken && (
                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                        <Link
                            to={`/reset-password?token=${resetToken}`}
                            style={{
                                display: 'inline-block',
                                padding: '12px 24px',
                                borderRadius: '10px',
                                background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
                                color: 'white',
                                textDecoration: 'none',
                                fontWeight: '700',
                                fontSize: '0.95rem',
                                boxShadow: '0 4px 15px rgba(76, 175, 80, 0.4)',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 6px 20px rgba(76, 175, 80, 0.5)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 4px 15px rgba(76, 175, 80, 0.4)';
                            }}
                        >
                            Go to Reset Password
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForgotPassword;

