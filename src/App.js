import React, { useState } from 'react';
import './App.css';

// ============================================
// SECTION 1: NAVBAR COMPONENT
// ============================================
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <span className="logo-icon">🏠</span>
          <span className="logo-text">PGFinder</span>
        </div>
        
        {/* Desktop Menu */}
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link">Home</a>
          <a href="#explore" className="nav-link">Explore PGs</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        {/* Login/Register Buttons */}
        <div className="nav-buttons">
          <button className="btn-secondary">Login</button>
          <button className="btn-primary">Register</button>
        </div>

        {/* Mobile Hamburger Menu */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};
// ============================================
// SECTION 2: HERO SECTION WITH SEARCH
// ============================================
const HeroSection = () => {
  const [searchData, setSearchData] = useState({
    city: '',
    area: '',
    college: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search Data:', searchData);
    alert(`Searching for PGs in ${searchData.city}, ${searchData.area}`);
    // Later connect to backend API here
  };

  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Find the Best PGs & Hostels Near Your College</h1>
        <p className="hero-subtitle">
          Verified listings • Real photos & videos • Direct owner contact • No broker fees
        </p>

        {/* Search Form */}
        <div className="search-box">
          <form onSubmit={handleSearch} className="search-form">
            
            {/* City Selection */}
            <div className="search-field">
              <label>City</label>
              <select 
                value={searchData.city}
                onChange={(e) => setSearchData({...searchData, city: e.target.value})}
                required
              >
                <option value="">Select City</option>
                <option value="pune">Pune</option>
                <option value="mumbai">Mumbai</option>
                <option value="delhi">Delhi</option>
                <option value="bangalore">Bangalore</option>
                <option value="hyderabad">Hyderabad</option>
                <option value="chennai">Chennai</option>
              </select>
            </div>

            {/* Area Input */}
            <div className="search-field">
              <label>Area</label>
              <input 
                type="text" 
                placeholder="e.g., Kothrud, Wakad"
                value={searchData.area}
                onChange={(e) => setSearchData({...searchData, area: e.target.value})}
                required
              />
            </div>

            {/* College Input */}
            <div className="search-field">
              <label>College/University</label>
              <input 
                type="text" 
                placeholder="e.g., Pune University"
                value={searchData.college}
                onChange={(e) => setSearchData({...searchData, college: e.target.value})}
              />
            </div>

            {/* Search Button */}
            <button type="submit" className="btn-search">
              🔍 Search PGs
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
// ============================================
// SECTION 3: WHY CHOOSE US (FEATURES)
// ============================================
const Features = () => {
  const features = [
    {
      icon: '✅',
      title: 'Verified PGs',
      description: 'All listings are verified by our team for authenticity and safety'
    },
    {
      icon: '📸',
      title: 'Real Photos & Videos',
      description: 'See actual property images and virtual tours before visiting'
    },
    {
      icon: '📞',
      title: 'Direct Owner Contact',
      description: 'Connect directly with property owners - no middlemen involved'
    },
    {
      icon: '🚫',
      title: 'No Broker Commission',
      description: 'Save money by eliminating broker fees and hidden charges'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="section-title">Why Choose PGFinder?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
// ============================================
// SECTION 4: POPULAR LOCATIONS
// ============================================
const PopularLocations = () => {
  const locations = [
    { city: 'Pune', areas: 'Kothrud, Wakad, Hinjewadi', count: '500+ PGs' },
    { city: 'Mumbai', areas: 'Andheri, Powai, Thane', count: '800+ PGs' },
    { city: 'Delhi', areas: 'Dwarka, Rohini, Laxmi Nagar', count: '600+ PGs' },
    { city: 'Bangalore', areas: 'Koramangala, BTM, Marathahalli', count: '700+ PGs' },
    { city: 'Hyderabad', areas: 'Gachibowli, Madhapur, Kukatpally', count: '450+ PGs' },
    { city: 'Chennai', areas: 'Anna Nagar, T Nagar, Velachery', count: '400+ PGs' }
  ];

  const handleExplore = (city) => {
    alert(`Exploring PGs in ${city}... (Connect to backend later)`);
  };

  return (
    <section className="popular-locations" id="explore">
      <div className="container">
        <h2 className="section-title">Popular Locations</h2>
        <div className="locations-grid">
          {locations.map((location, index) => (
            <div key={index} className="location-card">
              <h3 className="location-city">{location.city}</h3>
              <p className="location-areas">{location.areas}</p>
              <p className="location-count">{location.count}</p>
              <button 
                className="btn-explore"
                onClick={() => handleExplore(location.city)}
              >
                Explore
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
// ============================================
// SECTION 5: HOW IT WORKS
// ============================================
const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      title: 'Search',
      description: 'Select your city, area, and college to find nearby PGs'
    },
    {
      number: '2',
      title: 'View',
      description: 'Browse listings with photos, videos, facilities, and pricing'
    },
    {
      number: '3',
      title: 'Contact',
      description: 'Connect directly with property owners via call or chat'
    },
    {
      number: '4',
      title: 'Book',
      description: 'Reserve your seat online and move in hassle-free'
    }
  ];

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
// ============================================
// SECTION 6: CALL TO ACTION (FOR OWNERS)
// ============================================
const CallToAction = () => {
  const handleListProperty = () => {
    alert('Redirecting to Owner Registration... (Connect to backend later)');
  };

  return (
    <section className="cta">
      <div className="cta-content">
        <h2 className="cta-title">Are You a PG/Hostel Owner?</h2>
        <p className="cta-subtitle">List your property and reach thousands of students</p>
        <button className="btn-cta" onClick={handleListProperty}>
          List Your Property
        </button>
      </div>
    </section>
  );
};
// ============================================
// SECTION 7: FOOTER
// ============================================
const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        
        {/* About Section */}
        <div className="footer-section">
          <h3>PGFinder</h3>
          <p>Your trusted platform for finding safe and affordable student accommodation.</p>
        </div>
        
        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#explore">Explore PGs</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* For Owners */}
        <div className="footer-section">
          <h4>For Owners</h4>
          <ul>
            <li><a href="#list">List Your Property</a></li>
            <li><a href="#dashboard">Owner Dashboard</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul>
            <li>📧 info@pgfinder.com</li>
            <li>📞 +91 98765 43210</li>
            <li>📍 Pune, Maharashtra</li>
          </ul>
        </div>
      </div>
      
      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; 2026 PGFinder. All rights reserved.</p>
        <div className="social-links">
          <a href="#facebook">Facebook</a>
          <a href="#instagram">Instagram</a>
          <a href="#twitter">Twitter</a>
        </div>
      </div>
    </footer>
  );
};
// ============================================
// SECTION 8: MAIN APP COMPONENT
// ============================================
function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <Features />
      <PopularLocations />
      <HowItWorks />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;