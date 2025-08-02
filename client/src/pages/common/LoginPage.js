// client/src/pages/common/LoginPage.js
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../../assesets/logo.png';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const loggedInUser = await login(email, password);

            if (loggedInUser) {
                if (loggedInUser.role === 'admin') {
                    navigate('/admin');
                } else {
                    navigate('/');
                }
            }
        } catch (err) {
            console.error('Login attempt failed:', err.response || err);

            const message =
                (err.response &&
                    err.response.data &&
                    err.response.data.message) ||
                'Invalid credentials. Please check your email and password.';

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    // --- NEW, SIMPLIFIED UI STYLES ---
    const pageContainerStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#F5F5F5', // Light grey background
        fontFamily: 'Roboto, sans-serif',
    };

    const loginCardStyle = {
        width: '100%',
        maxWidth: '450px',
        padding: '40px',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
    };

    const loginHeaderStyle = {
        marginBottom: '20px',
    };

    const logoImageStyle = {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        marginBottom: '10px',
    };

    const websiteNameStyle = {
        fontSize: '2.2em',
        fontWeight: 'bold',
        color: '#6A1B4D', // Deep magenta
        margin: 0,
    };

    const subTitleStyle = {
        color: '#A0A0A0', // Muted grey
        fontSize: '1em',
        marginBottom: '30px',
    };

    const errorMessageStyle = {
        color: '#D32F2F', // A dark red
        backgroundColor: '#FFEBEE', // Light red background
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '25px',
        fontSize: '0.9em',
        fontWeight: '500',
        width: '100%',
        boxSizing: 'border-box',
    };

    const formStyle = {
        width: '100%',
    };

    const formGroupStyle = {
        marginBottom: '20px',
        textAlign: 'left',
        position: 'relative',
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '8px',
        fontWeight: '500',
        color: '#444',
        fontSize: '0.95em',
    };

    const inputStyle = {
        width: 'calc(100% - 24px)',
        padding: '12px',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        fontSize: '1em',
        boxSizing: 'border-box',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        ':focus': {
            borderColor: '#6A1B4D',
            boxShadow: '0 0 0 3px rgba(106, 27, 77, 0.1)',
        },
    };

    const forgotPasswordLinkStyle = {
        position: 'absolute',
        right: '0',
        top: '0',
        fontSize: '0.8em',
        color: '#6A1B4D',
        textDecoration: 'none',
        fontWeight: '500',
    };

    const loginButtonStyle = {
        width: '100%',
        padding: '15px 25px',
        backgroundColor: '#6A1B4D',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1em',
        fontWeight: 'bold',
        marginTop: '10px',
        boxShadow: '0 4px 10px rgba(106, 27, 77, 0.2)',
        transition: 'background-color 0.3s ease, transform 0.2s ease',
    };
    
    const disabledLoginButtonStyle = {
        ...loginButtonStyle,
        backgroundColor: '#C8A2C8', // Lighter purple
        cursor: 'not-allowed',
        boxShadow: 'none',
        transform: 'none',
    };

    const orDividerStyle = {
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        margin: '25px 0',
    };

    const orLineStyle = {
        flexGrow: 1,
        height: '1px',
        backgroundColor: '#E0E0E0',
    };

    const orTextStyle = {
        margin: '0 15px',
        color: '#A0A0A0',
        fontSize: '0.85em',
        fontWeight: '500',
    };

    const socialLoginContainerStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        width: '100%',
        marginBottom: '20px',
    };

    const socialButtonGoogleStyle = {
        width: '100%',
        padding: '12px 15px',
        borderRadius: '8px',
        border: '1px solid #E0E0E0',
        cursor: 'pointer',
        backgroundColor: 'white',
        color: '#4285F4',
        fontSize: '1em',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
    };

    const socialIconStyle = {
        fontSize: '1.1em',
    };

    const registerLinkStyle = {
        marginTop: '15px',
        fontSize: '0.9em',
        color: '#A0A0A0',
    };

    const linkStyle = {
        color: '#6A1B4D',
        textDecoration: 'none',
        fontWeight: 'bold',
        transition: 'color 0.3s ease',
    };

    return (
        <div style={pageContainerStyle}>
            <div style={loginCardStyle}>
                <div style={loginHeaderStyle}>
                    <img
                        src={logo}
                        alt="Moni Accessories Logo"
                        style={logoImageStyle}
                    />
                    <h1 style={websiteNameStyle}>Moni Accessories</h1>
                </div>

                <p style={subTitleStyle}>Please login to your account</p>
                
                {error && (
                    <p key={error} style={errorMessageStyle}>
                        <i className="fas fa-exclamation-circle"></i>
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} style={formStyle}>
                    <div style={formGroupStyle}>
                        <label htmlFor="email" style={labelStyle}>Email address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={inputStyle}
                            placeholder="your.email@example.com"
                        />
                    </div>
                    <div style={formGroupStyle}>
                        <label htmlFor="password" style={labelStyle}>
                            Password
                            <Link to="/forgot-password" style={forgotPasswordLinkStyle}>Forgot?</Link>
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={inputStyle}
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" style={loading ? disabledLoginButtonStyle : loginButtonStyle} disabled={loading}>
                        {loading ? 'Logging In...' : 'Login'}
                    </button>
                </form>

                <div style={orDividerStyle}>
                    <span style={orLineStyle}></span>
                    <span style={orTextStyle}>or</span>
                    <span style={orLineStyle}></span>
                </div>

                <div style={socialLoginContainerStyle}>
                    <button style={socialButtonGoogleStyle}>
                        <i className="fab fa-google" style={socialIconStyle}></i> Login with Google
                    </button>
                </div>

                <p style={registerLinkStyle}>
                    Don't have an account? <Link to="/register" style={linkStyle}>Signup</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;