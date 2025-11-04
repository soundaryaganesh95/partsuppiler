// src/pages/AboutUsPage.jsx
import React from 'react';
import Navbar from '../components/Navbar'; // Assuming consistent navigation

// Helper component to house all the static images
const StaticAboutUsContent = () => {
    return (
        <section className="about-us-content">
            {/* Note: All image files must be placed in the public/ directory 
            for this pathing to work in a standard Create React App setup.
            */}
            
            {/* Hero/Banner Image (we.png) */}
            <img 
                src="we.png" 
                alt="About Us Banner" 
                style={{ 
                    width: '100%', 
                    maxWidth: '1700px', 
                    display: 'block', 
                    margin: '0 auto', 
                    marginLeft: '-99px' // Preserving the original margin from HTML
                }} 
            />
            
            {/* Our Story/History (us.png) */}
            <img 
                src="us.png" 
                alt="Our Story Section" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />
            
            {/* Key Information/Milestones (12.png) */}
            <img 
                src="12.png" 
                alt="Milestones and Figures" 
                style={{ 
                    width: '100%', 
                    maxWidth: '1500px', 
                    display: 'block', 
                    margin: '0 auto', 
                    marginLeft: '2px' // Preserving the original margin from HTML
                }} 
            />
            
            {/* Offerings/Services (offer.png) */}
            <img 
                src="offer.png" 
                alt="What We Offer" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />
            
            {/* Who We Are (who.png) */}
            <img 
                src="who.png" 
                alt="Meet the Team / Who We Are" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />

            {/* Dreams/Call to Action Banner (dreams1.png) */}
            <img 
                src="dreams1.png" 
                alt="Dreams Call to Action" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />
            
            {/* Footer Image (footer.png) */}
            <img 
                src="footer.png" 
                alt="Footer Section" 
                style={{ width: '100%', maxWidth: '1700px', display: 'block', margin: '0 auto' }} 
            />
        </section>
    );
};

const AboutUsPage = () => {
    return (
        <div className="about-us-page">
            <Navbar />
            <main>
                <StaticAboutUsContent />
            </main>
        </div>
    );
};

export default AboutUsPage;