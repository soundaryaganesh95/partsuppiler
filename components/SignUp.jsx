// src/pages/SignUpPage.jsx
import React, { useState } from 'react';

const SignUpPage = () => {
    // State to hold form data
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        const { type, id, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [id]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app: handle user registration/API call here
        console.log('Sign Up attempt with data:', formData);
        alert(`Attempting to register user: ${formData.name} (${formData.email})`);
    };

    return (
        <section className="signup-page-container" style={signUpPageContainerStyle}>
            
            {/* Promo Side (Can be used for images, marketing text, etc.) */}
            <div className="signup-promo-side" style={signUpPromoSideStyle}>
                 <div className="promo-text-content">
                    <h2 style={{ color: 'white', padding: '20px' }}>Join the Event Planning Community!</h2>
                 </div>
            </div>
            
            {/* Sign Up Form Side */}
            <div className="signup-form-side" style={signUpFormSideStyle}>
                <div className="signup-panel" style={signUpPanelStyle}>
                    <h1>Sign Up</h1>
                    <p className="welcome-message">Welcome to One Event, we hope your stay with us feels as bright as the morning sun.</p>
        
                    <form className="signup-form" onSubmit={handleSubmit} style={signUpFormStyle}>
                        
                        <input 
                            type="text" 
                            id="name"
                            placeholder="Your Name" 
                            value={formData.name}
                            onChange={handleChange}
                            required 
                            style={inputStyle}
                        />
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
        
                        <button type="submit" className="signup-button" style={signUpButtonStyle}>
                            Sign Up
                        </button>
                    </form>
        
                    <div className="login-link-area" style={loginLinkAreaStyle}>
                        <p>
                            Already have an account? 
                            <a href="#" className="login-link" style={loginLinkStyle}>
                                Login
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- Structural Styles (Matching the Login component structure) ---

const signUpPageContainerStyle = {
    display: 'flex',
    minHeight: '100vh',
    width: '100vw',
    fontFamily: 'Poppins, sans-serif'
};

const signUpPromoSideStyle = {
    flex: 1,
    backgroundColor: '#7f67b5', // A purple tone from your logo palette for variety
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
};

const signUpFormSideStyle = {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF'
};

const signUpPanelStyle = {
    width: '80%',
    maxWidth: '400px',
    padding: '40px',
    textAlign: 'center'
};

const signUpFormStyle = {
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

const signUpButtonStyle = {
    padding: '15px',
    backgroundColor: '#e54c7d', // A pink tone from your logo palette for variety
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
};

const loginLinkAreaStyle = {
    marginTop: '20px',
    fontSize: '14px'
};

const loginLinkStyle = {
    color: '#1A1363',
    textDecoration: 'none',
    fontWeight: '600',
    marginLeft: '5px'
};

export default SignUpPage;