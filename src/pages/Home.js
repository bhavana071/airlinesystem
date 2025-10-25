import React from 'react';
import FlightSearch from '../components/flights/FlightSearch';
import { Link } from 'react-router-dom';

const Home = () => {
  const popularDestinations = [
    { city: 'Paris', country: 'France', price: '$299', image: '🇫🇷' },
    { city: 'Tokyo', country: 'Japan', price: '$599', image: '🇯🇵' },
    { city: 'New York', country: 'USA', price: '$199', image: '🇺🇸' },
    { city: 'Dubai', country: 'UAE', price: '$399', image: '🇦🇪' },
    { city: 'Sydney', country: 'Australia', price: '$499', image: '🇦🇺' },
    { city: 'London', country: 'UK', price: '$249', image: '🇬🇧' }
  ];

  // Marquee destinations data
  const marqueeDestinations = [
    '✈️ New York', '🗼 Paris', '🗼 Tokyo', '🏙️ Dubai', '🌉 Sydney', 
    '🏰 London', '🗽 Singapore', '🏯 Bangkok', '🎭 Rome', '🌃 Istanbul',
    '🏔️ Zurich', '🌊 Barcelona', '🎡 Las Vegas', '🕌 Mumbai', '🎎 Seoul'
  ];

  return (
    <div className="home-page">
      {/* Enhanced Hero Section with Glassmorphism & 3D Effects */}
      <section className="hero-glass">
        <div className="hero-glass-background">
          <div className="floating-airplane-3d">✈️</div>
          <div className="floating-cloud-3d cloud-1">☁️</div>
          <div className="floating-cloud-3d cloud-2">☁️</div>
          <div className="floating-cloud-3d cloud-3">☁️</div>
          <div className="floating-star-3d star-1">⭐</div>
          <div className="floating-star-3d star-2">⭐</div>
        </div>
        
        <div className="hero-glass-content">
          <div className="hero-text-glass">
            <h1 className="hero-title-glass">
              <span className="title-part-1">Discover</span>
              <span className="title-part-2">The World</span>
              <span className="title-part-3">With SkyWings</span>
            </h1>
            <p className="hero-subtitle-glass">
              Book flights to over 500 destinations worldwide with unbeatable prices and exceptional service.
            </p>
            
            {/* Animated Stats */}
            <div className="hero-stats-glass">
              <div className="stat-glass">
                <div className="stat-number-glass" data-count="500">0+</div>
                <div className="stat-label-glass">Destinations</div>
                <div className="stat-icon-glass">🌍</div>
              </div>
              <div className="stat-glass">
                <div className="stat-number-glass" data-count="1000">0+</div>
                <div className="stat-label-glass">Happy Travelers</div>
                <div className="stat-icon-glass">😊</div>
              </div>
              <div className="stat-glass">
                <div className="stat-number-glass">24/7</div>
                <div className="stat-label-glass">Support</div>
                <div className="stat-icon-glass">🛡️</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hero-buttons-glass">
              <Link to="/search" className="btn-glass btn-primary-glass">
                <span className="btn-text">Book Your Flight</span>
                <span className="btn-sparkle">✨</span>
              </Link>
              <Link to="/search" className="btn-glass btn-secondary-glass">
                <span className="btn-text">Explore Deals</span>
                <span className="btn-arrow">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Animated Marquee */}
        <div className="marquee-container-glass">
          <div className="marquee-track-glass">
            <div className="marquee-content-glass">
              {marqueeDestinations.map((destination, index) => (
                <span key={index} className="marquee-item-glass">
                  {destination}
                </span>
              ))}
              {/* Duplicate for seamless loop */}
              {marqueeDestinations.map((destination, index) => (
                <span key={`dup-${index}`} className="marquee-item-glass">
                  {destination}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator-glass">
          <div className="scroll-arrow-glass"></div>
          <span>Scroll to Explore</span>
        </div>
      </section>
      
      {/* Rest of your existing code remains the same */}
      <section className="search-section-glass">
        <div className="container-glass">
          <FlightSearch />
        </div>
      </section>
      
      <section className="popular-destinations-glass section-glass">
        <div className="container-glass">
          <div className="text-center-glass mb-4-glass">
            <h2>Popular Destinations</h2>
            <p>Explore our most sought-after travel spots</p>
          </div>
          
          <div className="destinations-grid-glass">
            {popularDestinations.map((destination, index) => (
              <div key={index} className="destination-card-glass">
                <div className="destination-flag-glass">{destination.image}</div>
                <div className="destination-info-glass">
                  <h3>{destination.city}</h3>
                  <p>{destination.country}</p>
                </div>
                <div className="destination-price-glass">
                  from {destination.price}
                </div>
                <Link 
                  to={`/search?origin=&destination=${destination.city}&departureDate=&passengers=1&class=economy`}
                  className="destination-btn-glass"
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="features-glass section-glass">
        <div className="container-glass">
          <div className="text-center-glass mb-4-glass">
            <h2>Why Choose SkyWings?</h2>
            <p>Experience the difference with our premium services</p>
          </div>
          
          <div className="feature-grid-glass">
            <div className="feature-card-glass">
              <div className="feature-icon-glass">✈</div>
              <h3>Best Prices Guaranteed</h3>
              <p>Find the lowest fares for your desired destinations with our price match guarantee.</p>
            </div>
            
            <div className="feature-card-glass">
              <div className="feature-icon-glass">🛡️</div>
              <h3>Safe & Secure</h3>
              <p>Your safety is our priority. Fly with confidence with our enhanced safety measures.</p>
            </div>
            
            <div className="feature-card-glass">
              <div className="feature-icon-glass">⭐</div>
              <h3>Premium Service</h3>
              <p>Enjoy exceptional in-flight service and comfortable seating on all our flights.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="special-deals-glass section-glass">
        <div className="container-glass">
          <div className="text-center-glass mb-4-glass">
            <h2>Special Offers</h2>
            <p>Limited time deals you don't want to miss</p>
          </div>
          
          <div className="deals-grid-glass">
            <div className="deal-card-glass">
              <div className="deal-badge-glass">Save 30%</div>
              <h4>New York to Paris</h4>
              <p className="deal-price-glass">$499</p>
              <p className="deal-dates-glass">Travel until Dec 2024</p>
              <Link to="/search?origin=New York&destination=Paris&departureDate=&passengers=1&class=economy" className="deal-btn-glass">
                Book Now
              </Link>
            </div>
            
            <div className="deal-card-glass">
              <div className="deal-badge-glass">Save 25%</div>
              <h4>London to Tokyo</h4>
              <p className="deal-price-glass">$699</p>
              <p className="deal-dates-glass">Travel until Nov 2024</p>
              <Link to="/search?origin=London&destination=Tokyo&departureDate=&passengers=1&class=economy" className="deal-btn-glass">
                Book Now
              </Link>
            </div>
            
            <div className="deal-card-glass">
              <div className="deal-badge-glass">Save 40%</div>
              <h4>Dubai to Singapore</h4>
              <p className="deal-price-glass">$349</p>
              <p className="deal-dates-glass">Travel until Jan 2025</p>
              <Link to="/search?origin=Dubai&destination=Singapore&departureDate=&passengers=1&class=economy" className="deal-btn-glass">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <section className="cta-section-glass section-glass">
        <div className="container-glass text-center-glass">
          <h2>Ready to Explore?</h2>
          <p className="mb-4-glass">Start your journey today and create unforgettable memories</p>
          <Link to="/search" className="btn-glass btn-light-glass">
            Browse All Flights
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;