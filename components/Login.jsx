// src/pages/LoginPage.jsx
import React, { useState } from 'react';

const LoginPage = () => {
    // State to hold form data (essential for any React form)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false,
    });

    const handleChange = (e) => {
        const { type, id, value, checked } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [id]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app: handle authentication logic here (e.g., call an API)
        console.log('Login attempt with data:', formData);
        alert(`Attempting to log in with: ${formData.email}`);
    };

    // Note: The following styles are structural based on the HTML classes you provided.
    // All specific design/styling would ideally be in a separate CSS file (e.g., login.css).

    return (
        <section className="login-page-container" style={loginPageContainerStyle}>
            
            {/* Promo Side (for background image or branding content) */}
            <div className="login-promo-side" style={loginPromoSideStyle}>
                 {/* This side is often filled with a striking background image or branding text */}
                 <h2 style={{ color: 'white', padding: '20px' }}>Your Dream Event Starts Here</h2>
            </div>
            
            {/* Login Form Side */}
            <div className="login-form-side" style={loginFormSideStyle}>
                <div className="login-panel" style={loginPanelStyle}>
                    <h1>Login</h1>
                    <p className="welcome-message">Welcome back, we are glad you're feeling beautiful today.</p>
                    <p className="continue-prompt">Login to continue</p>
        
                    <form className="login-form" onSubmit={handleSubmit} style={loginFormStyle}>
                        
                        <input 
                            type="email" 
                            id="email"
                            placeholder="Email" 
                            value={formData.email}
                            onChange={handleChange}
                            required 
                            style={inputStyle}
                        />
                        <input 
                            type="password" 
                            id="password"
                            placeholder="Password" 
                            value={formData.password}
                            onChange={handleChange}
                            required 
                            style={inputStyle}
                        />
        
                        <div className="remember-me-group" style={rememberMeGroupStyle}>
                            <input 
                                type="checkbox" 
                                id="rememberMe"
                                checked={formData.rememberMe}
                                onChange={handleChange}
                            />
                            <label htmlFor="rememberMe">Remember me</label>
                        </div>
        
                        <button type="submit" className="login-button" style={loginButtonStyle}>
                            Login
                        </button>
                    </form>
        
                    <div className="register-link-area" style={registerLinkAreaStyle}>
                        <p>
                            Don't have an account? 
                            {/* The original HTML had "Already have an account? Register," which seems backwards, 
                                so I'm correcting it to the standard "Don't have an account? Register." */}
                            <a href="#" className="register-link" style={registerLinkStyle}>
                                Register
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- Structural Styles (Ideally in src/styles/login.css) ---

const loginPageContainerStyle = {
    display: 'flex',
    minHeight: '100vh',
    width: '100vw',
    fontFamily: 'Poppins, sans-serif'
};

const loginPromoSideStyle = {
    flex: 1,
    backgroundColor: '#1A1363', // Dark blue background for promo side
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    // You'd add a background image here in CSS
};

const loginFormSideStyle = {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF'
};

const loginPanelStyle = {
    width: '80%',
    maxWidth: '400px',
    padding: '40px',
    textAlign: 'center'
};

const loginFormStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginTop: '30px'
};

const inputStyle = {
    padding: '15px',
    borderRadius: '5px',
    border: '1px solid #E0E0E0',
    fontSize: '16px'
};

const rememberMeGroupStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    fontSize: '14px',
    marginTop: '-10px'
};

const loginButtonStyle = {
    padding: '15px',
    backgroundColor: '#000000', // Black button
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
};

const registerLinkAreaStyle = {
    marginTop: '20px',
    fontSize: '14px'
};

const registerLinkStyle = {
    color: '#1A1363',
    textDecoration: 'none',
    fontWeight: '600',
    marginLeft: '5px'
};

export default LoginPage;