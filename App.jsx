import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoriesSection from './components/CategoriesSection';
import PopularVenueSection from './components/PopularVenueSection';
// Import other sections (DreamsSection, VideoSection, ReviewSection, Footer)

// Import the main CSS file (e.g., in src/styles.css)
import './styles.css'; 
// NOTE: For better practice, you would scope the CSS 
// using CSS Modules (e.g., styles.module.css) or a library like Styled Components.

function App() {
  // Mock data for demonstration purposes
  const categories = [
    { title: 'DESTINATION WEDDINGS', img: 'image 1.png' },
    { title: 'HONEYMOON & TRAVEL WEDDING', img: 'image 2.png' },
    { title: 'VIDEOGRAPHERS WEDDING', img: 'image 3.png' },
    { title: 'CELEBRANT', img: 'image4.png' },
  ];

  const venues = [
    { title: 'CELEBRANT', img: 'celeb.png' },
    { title: 'MAKEUP ARTIST', img: 'makeup.png' },
    { title: 'WEDDING VENUE', img: 'wedding.png' },
    { title: 'DECORATORS', img: 'dec.png' },
  ];

  return (
    <>
      <Navbar />
      <HeroSection />
      <CategoriesSection title="Browse By Category" items={categories} viewAllText="View All (10)" viewAllLink="suppiler.html" />
      <PopularVenueSection title="Popular Venue" items={venues} viewAllText="View All (1000)" viewAllLink="venue.html" />

      {/* Placeholder for the large image sections */}
      <img src="dreams.png" style={{ width: '100%', maxWidth: '1700px', display: 'block', margin: '0 auto' }} alt="Dreams" />
      <img src="video.png" style={{ width: '100%', maxWidth: '1700px', display: 'block', margin: '0 auto' }} alt="Video Callout" />
      <img src="video1.png" style={{ width: '100%', maxWidth: '1700px', display: 'block', margin: '0 auto' }} alt="Video Section" />
      <img src="review.png" style={{ width: '100%', maxWidth: '1700px', display: 'block', margin: '0 auto' }} alt="Review Section" />
      <img src="footer.png" style={{ width: '100%', maxWidth: '1700px', display: 'block', margin: '0 auto' }} alt="Footer" />
      {/* The large image placeholders should ideally be their own structured React components */}
    </>
  );
}

export default App;