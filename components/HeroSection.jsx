import React from 'react';

function HeroSection() {
  // Mock data for dropdown options
  const categories = [
    'Select Category', 'Decorators', 'Venue Planners', 'Choreographers', 
    'Makeup Artist', 'Bar Services', 'Designers', 'Celebrant', 
    'Honeymoon', 'Photographer', 'Videographer'
  ];
  const locations = [
    'Select Location', 'Chennai', 'Mumbai', 'Madurai', 'Delhi', 
    'Dubai', 'Kanniyakumari', 'Tirunelveli', 'Bangaloure', 
    'Tiruvananthapuram', 'Kochi'
  ];

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>Your Wedding, Your Way</h1>
        <div className="search-bar-container">
          
          {/* Category Dropdown */}
          <div className="dropdown">
            <select id="categorySelect">
              {categories.map((cat, index) => (
                <option key={index} value={cat.toLowerCase().replace(/ /g, '-')}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          
          {/* Location Dropdown */}
          <div className="dropdown">
            <select id="locationSelect">
              {locations.map((loc, index) => (
                <option key={index} value={loc.toLowerCase()}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
          
          {/* Empty dropdown div from original HTML - kept for layout consistency */}
          <div className="dropdown"></div> 
          
          <button className="search-button">Search</button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
// src/components/HeroSection.jsx
import React from 'react';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>Our Weeding Venues</h1>
        <div className="search-bar-container">
          <div className="dropdown">
            <select id="categorySelect">
              <option value="">Select Category</option>
              <option value="decorators">Decorators</option>
              <option value="venue-planners">Venue Planners</option>
              <option value="choreographers">Choreographers</option>
              <option value="makeup-artist">Makeup Artist</option>
              <option value="bar-services">Bar Services</option>
              <option value="designers">Designers</option>
              <option value="celebrant">Celebrant</option>
              <option value="honeymoon">Honeymoon</option>
              <option value="photographer">Photographer</option>
              <option value="videographer">Videographer</option>
            </select>
          </div>
          <div className="dropdown">
            <select id="locationSelect">
              <option value="">Select Location</option>
              <option value="chennai">Chennai</option>
              <option value="mumbai">Mumbai</option>
              <option value="madurai">Madurai</option>
              <option value="delhi">Delhi</option>
              <option value="dubai">Dubai</option>
              <option value="kanniyakumari">Kanniyakumari</option>
              <option value="tirunelveli">Tirunelveli</option>
              <option value="bangaloure">Bangaloure</option>
              <option value="tiruvananthapuram">Tiruvananthapuram</option>
              <option value="kochi">Kochi</option>
            </select>
          </div>
          {/* The original HTML had an empty third dropdown, which is omitted here for cleanliness */}
          <button className="search-button">Search</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;