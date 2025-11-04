import React from 'react';

function Navbar() {
  const navLinks = [
    { name: 'Home', link: 'index.html', isActive: true },
    { name: 'Venue', link: 'venue.html', isActive: false },
    { name: 'Suppliers', link: 'suppiler.html', isActive: false },
    { name: 'Media', link: 'media.html', isActive: false },
    { name: 'About', link: 'about.html', isActive: false },
    { name: 'Contact Us', link: 'contact.html', isActive: false },
    { name: 'Login', link: 'login.html', isActive: false },
    { name: 'Sign Up', link: 'signup.html', isActive: false },
  ];

  return (
    <header className="navbar">
      {/* Assuming 'one.png' is the combined logo image */}
      <div className="logo">
        <img src="one.png" style={{ width: '190px' }} alt="One Event Logo" />
      </div>
      
      <nav className="nav-links">
        <ul>
          {navLinks.map((item, index) => (
            <li key={index}>
              <a 
                href={item.link} 
                className={item.isActive ? 'active' : ''}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
// src/components/Navbar.jsx
import React from 'react';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo">
        {/* Assuming 'one.png' is in the public folder */}
        <img src="one.png" alt="One Event Logo" style={{ width: '190px' }} />
      </div>
      <nav className="nav-links">
        <ul>
          {/* Note: In a real React app, you'd use <Link to="/..."> from react-router-dom */}
          <li><a href="index.html">Home</a></li>
          <li><a href="venue.html" className="active">Venue</a></li>
          <li><a href="suppiler.html">Suppliers</a></li>
          <li><a href="media.html">Media</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="login.html">Login</a></li>
          <li><a href="signup.html">Sign Up</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;