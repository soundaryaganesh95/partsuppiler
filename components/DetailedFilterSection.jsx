// src/components/DetailedFiltersSection.jsx
import React from 'react';

const DetailedFiltersSection = () => {
  return (
    <section className="detailed-filters-section">
      <div className="filter-bar-container">
        
        <div className="filter-dropdown">
          {/* Added 'required' to make the select 'valid' for CSS styling, but in React, you'd manage state */}
          <select id="guestSelect" required>
            <option value="" disabled selected>No. of Guests</option>
            <option value="50-100">50 - 100</option>
            <option value="100-200">100 - 200</option>
            <option value="200+">200+</option>
          </select>
        </div>

        <div className="filter-dropdown">
          <select id="venueTypeSelect" required>
            <option value="" disabled selected>Venue Type</option>
            <option value="indoor">Indoor</option>
            <option value="outdoor">Outdoor</option>
            <option value="beach">Beach</option>
          </select>
        </div>

        <div className="filter-dropdown">
          <select id="spacePreferenceSelect" required>
            <option value="" disabled selected>Space Preference</option>
            <option value="banquet-hall">Banquet Hall</option>
            <option value="lawn">Lawn/Garden</option>
            <option value="terrace">Terrace</option>
          </select>
        </div>

        <div className="filter-dropdown">
          <select id="ratingSelect" required>
            <option value="" disabled selected>Rating</option>
            <option value="5">★★★★★</option>
            <option value="4">★★★★+</option>
            <option value="3">★★★+</option>
          </select>
        </div>

        <button className="filter-search-button">Search</button>
      </div>
    </section>
  );
};

export default DetailedFiltersSection;