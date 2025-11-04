// src/pages/SuppliersPage.jsx
import React from 'react';
import Navbar from '../components/Navbar'; // Assuming you reuse the Navbar

// Helper component for all the static images
const StaticSuppliersContent = () => {
    return (
        <section className="supplier-page-content">
            {/* The first image, likely the hero/banner */}
            <img 
                src="suppilers.png" 
                alt="Suppliers Page Banner" 
                style={{ width: '100%', maxWidth: '1700px', display: 'block', margin: '0 auto', marginLeft: '-5px' }} 
            />
            
            {/* Suppliers Categories Heading (from HTML) */}
            <h2 style={{ fontSize: 'xx-large', marginLeft: '50px', padding: '20px 0' }}>
                Suppliers Categories
            </h2>
            
            {/* Category Listing Image */}
            <img 
                src="image111.png" 
                alt="Supplier Categories Listing" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />
            
            {/* Popular Suppliers Image */}
            <img 
                src="popular.png" 
                alt="Popular Suppliers Section" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />
            
            {/* Trending/Inspiration Image */}
            <img 
                src="trend.png" 
                alt="Trending Event Ideas" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />
            
            {/* Choreographer/Specific Supplier Image */}
            <img 
                src="cheo.png" 
                alt="Choreographers Section" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />

            {/* General Content Box Image */}
            <img 
                src="box.png" 
                alt="Call to Action Box" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto' }} 
            />
            
            {/* Footer Image */}
            <img 
                src="footer.png" 
                alt="Footer Section" 
                style={{ width: '100%', maxWidth: '1500px', display: 'block', margin: '0 auto', marginLeft: '9px' }} 
            />
        </section>
    );
};

const SuppliersPage = () => {
    return (
        <div className="suppliers-page">
            <Navbar />
            <main>
                <StaticSuppliersContent />
            </main>
        </div>
    );
};

export default SuppliersPage;