// client/src/components/admin/AdminNav.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assesets/logo.png';

const AdminNav = () => {
    const { logout, impersonatingUser, exitImpersonation } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleExitImpersonation = async () => {
        const success = await exitImpersonation();
        if (success) {
            navigate('/admin'); // Go back to admin dashboard
        }
    };

    return (
        <div style={navContainerStyle}>
            <div style={brandSectionStyle}>
                <img src={logo} alt="Yogi Tech Logo" style={brandLogoStyle} />
                <h3 style={brandTitleStyle}>Admin Dashboard</h3>
            </div>

            <ul style={navListStyle}>
                <li style={navItemStyle}>
                    <Link to="/admin" style={navLinkStyle}>
                        <i className="fas fa-tachometer-alt" style={navIconStyle}></i> Dashboard
                    </Link>
                </li>
                <li style={navItemStyle}>
                    <Link to="/admin/products" style={navLinkStyle}>
                        <i className="fas fa-box-open" style={navIconStyle}></i> Products
                    </Link>
                </li>
                <li style={navItemStyle}>
                    <Link to="/admin/customers" style={navLinkStyle}>
                        <i className="fas fa-users" style={navIconStyle}></i> Customers
                    </Link>
                </li>
                <li style={navItemStyle}>
                    <Link to="/admin/orders" style={navLinkStyle}>
                        <i className="fas fa-shopping-basket" style={navIconStyle}></i> Orders
                    </Link>
                </li>
                <li style={navItemStyle}>
                    <Link to="/admin/settings" style={navLinkStyle}>
                        <i className="fas fa-cog" style={navIconStyle}></i> Settings
                    </Link>
                </li>
            </ul>

            <div style={rightSectionStyle}>
                {impersonatingUser && (
                    <div style={impersonationAlertStyle}>
                        <p style={impersonationTextStyle}>
                            <i className="fas fa-user-secret" style={impersonationIconStyle}></i> Impersonating: 
                            <strong>{impersonatingUser.firstName} {impersonatingUser.lastName}</strong>
                        </p>
                        <button onClick={handleExitImpersonation} style={exitImpersonationButtonStyle}>
                            Exit Impersonation
                        </button>
                    </div>
                )}
                <button onClick={handleLogout} style={logoutButtonStyle}>
                    <i className="fas fa-sign-out-alt" style={logoutIconStyle}></i> Logout
                </button>
            </div>
        </div>
    );
};

// --- Updated Inline Styles for a Top-Aligned Navigation Bar ---
const navContainerStyle = {
    height: '70px', // Fixed height for the top bar
    width: '100%',
    backgroundColor: '#1E2833', // A different, dark charcoal
    color: '#E0E0E0',
    padding: '0 30px',
    boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
    display: 'flex',
    justifyContent: 'space-between', // Aligns items to the left and right
    alignItems: 'center', // Vertically centers items
    fontFamily: 'Segoe UI, sans-serif',
    position: 'fixed', // Keeps the nav bar at the top
    top: 0,
    left: 0,
    zIndex: 1000, // Ensures it's on top of other content
};

const brandSectionStyle = {
    display: 'flex',
    alignItems: 'center',
};

const brandLogoStyle = {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    marginRight: '10px',
    border: '2px solid #5CACE0', // A calming blue accent
    boxShadow: '0 0 8px rgba(92, 172, 224, 0.4)',
};

const brandTitleStyle = {
    fontSize: '1.2em',
    fontWeight: '600',
    color: '#5CACE0',
    letterSpacing: '0.8px',
    margin: 0,
};

const navListStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex', // Arranges list items horizontally
    alignItems: 'center',
    gap: '20px', // Space between nav items
};

const navItemStyle = {
    transition: 'transform 0.2s ease',
};

const navLinkStyle = {
    color: '#E0E0E0',
    textDecoration: 'none',
    fontSize: '1em',
    padding: '10px 15px',
    borderRadius: '5px',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.3s ease, color 0.3s ease',
};

const navIconStyle = {
    marginRight: '8px',
    fontSize: '1em',
    color: '#9E9E9E',
    transition: 'color 0.3s ease',
};

const rightSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
};

const logoutButtonStyle = {
    background: 'linear-gradient(45deg, #FF6F61, #E6554A)', // Reddish-orange gradient
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    padding: '10px 15px',
    cursor: 'pointer',
    fontSize: '0.9em',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(255, 111, 97, 0.3)',
    transition: 'all 0.3s ease',
};

const logoutIconStyle = {
    marginRight: '8px',
    fontSize: '1em',
};

const impersonationAlertStyle = {
    padding: '8px 15px',
    backgroundColor: '#FFC83D', // Bright, warning-like yellow
    color: '#333',
    borderRadius: '5px',
    fontSize: '0.85em',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 2px 8px rgba(255, 200, 61, 0.4)',
};

const impersonationTextStyle = {
    margin: 0,
    lineHeight: '1.2',
    display: 'flex',
    alignItems: 'center',
};

const impersonationIconStyle = {
    marginRight: '8px',
    fontSize: '1em',
};

const exitImpersonationButtonStyle = {
    background: '#E6554A',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '3px',
    cursor: 'pointer',
    fontSize: '0.8em',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease',
};

export default AdminNav;