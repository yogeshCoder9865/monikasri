// client/src/components/customer/CustomerNav.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assesets/logo.png';

const CustomerNav = () => {
    const { logout, impersonatingUser, exitImpersonation } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleExitImpersonation = async () => {
        const success = await exitImpersonation();
        if (success) {
            navigate('/admin'); // Redirect back to admin portal after exiting
        }
    };

    return (
        <div style={navContainerStyle}>
            <div style={leftSectionStyle}>
                {/* Logo and Website Name */}
                <div style={logoSectionStyle}>
                    <img
                        src={logo}
                        alt="Moni Accessories Logo"
                        style={logoImageStyle}
                    />
                    <h1 style={websiteNameStyle}>Moni Accessories</h1>
                </div>

                <ul style={navListStyle}>
                    <li style={navItemStyle}>
                        <Link to="/" style={navLinkStyle}>
                            <i style={navIconStyle} className="fas fa-home"></i> Home
                        </Link>
                    </li>
                    <li style={navItemStyle}>
                        <Link to="/products" style={navLinkStyle}>
                            <i style={navIconStyle} className="fas fa-box"></i> Products
                        </Link>
                    </li>
                    <li style={navItemStyle}>
                        <Link to="/my-orders" style={navLinkStyle}>
                            <i style={navIconStyle} className="fas fa-clipboard-list"></i> My Orders
                        </Link>
                    </li>
                </ul>
            </div>

            <div style={rightSectionStyle}>
                {impersonatingUser && (
                    <div style={impersonationBannerStyle}>
                        <p style={impersonationTextStyle}>
                            <i className="fas fa-user-secret" style={impersonationIconStyle}></i> Viewing as: 
                            <strong style={{ color: '#2c3e50' }}>{impersonatingUser.firstName} {impersonatingUser.lastName}</strong>
                        </p>
                        <button onClick={handleExitImpersonation} style={exitImpersonationButtonStyle}>
                            Exit Impersonation
                        </button>
                    </div>
                )}
                <Link to="/cart" style={cartLinkStyle}>
                    <i className="fas fa-shopping-cart"></i> Cart
                </Link>
                <Link to="/profile" style={profileLinkStyle}>
                    <i className="fas fa-user-circle"></i> Profile
                </Link>
                <button onClick={handleLogout} style={logoutButtonStyle}>
                    <i style={logoutIconStyle} className="fas fa-sign-out-alt"></i> Logout
                </button>
            </div>
        </div>
    );
};

// --- Updated Inline Styles for a Top-Aligned Navigation Bar (Customer) ---

const navContainerStyle = {
    height: '65px',
    width: '100%',
    backgroundColor: '#fff', // Light background
    color: '#333',
    padding: '0 25px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontFamily: 'Inter, sans-serif',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 1000,
};

const leftSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '40px',
};

const logoSectionStyle = {
    display: 'flex',
    alignItems: 'center',
};

const logoImageStyle = {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    marginRight: '10px',
    border: '2px solid #556B2F', // Olive green accent
};

const websiteNameStyle = {
    fontSize: '1.4em',
    fontWeight: '700',
    color: '#556B2F', // Olive green
    letterSpacing: '0.5px',
    margin: 0,
};

const navListStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
};

const navItemStyle = {
    // No specific style needed, link styles handle it
};

const navLinkStyle = {
    color: '#555',
    textDecoration: 'none',
    fontSize: '0.95em',
    fontWeight: '500',
    padding: '10px 0', // Padding for hover effect
    transition: 'color 0.3s ease, border-bottom 0.3s ease',
    borderBottom: '2px solid transparent',
};

const navIconStyle = {
    marginRight: '8px',
    fontSize: '0.9em',
};

const rightSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
};

const cartLinkStyle = {
    ...navLinkStyle,
    color: '#556B2F', // Olive green for cart
    ':hover': {
        color: '#8B9C6C',
        borderBottom: '2px solid #556B2F',
    },
};

const profileLinkStyle = {
    ...navLinkStyle,
    color: '#556B2F',
    ':hover': {
        color: '#8B9C6C',
        borderBottom: '2px solid #556B2F',
    },
};

const logoutButtonStyle = {
    ...navLinkStyle,
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    color: '#C0392B', // Dark red for logout
    ':hover': {
        color: '#E74C3C',
        borderBottom: '2px solid #C0392B',
    },
};

const logoutIconStyle = {
    marginRight: '8px',
    fontSize: '0.9em',
};

const impersonationBannerStyle = {
    padding: '8px 15px',
    backgroundColor: '#F7DC6F', // Muted yellow
    color: '#2c3e50',
    borderRadius: '5px',
    fontSize: '0.85em',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 2px 6px rgba(247, 220, 111, 0.4)',
};

const impersonationTextStyle = {
    margin: 0,
    lineHeight: '1.2',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
};

const impersonationIconStyle = {
    fontSize: '1em',
};

const exitImpersonationButtonStyle = {
    background: '#C0392B',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '3px',
    cursor: 'pointer',
    fontSize: '0.8em',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease',
};

export default CustomerNav;