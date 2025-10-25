import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn');
    const user = localStorage.getItem('currentUser');
    
    if (loggedIn === 'true' && user) {
      try {
        setIsLoggedIn(true);
        setCurrentUser(JSON.parse(user));
      } catch (error) {
        console.error('Error parsing user data:', error);
        // Clear invalid data
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    setCurrentUser(null);
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">✈</span>
            SkyWings
          </Link>
          
          <nav>
            <ul className="nav-links">
              <li><Link to="/" className={isActive('/')}>Home</Link></li>
              <li><Link to="/search" className={isActive('/search')}>Flights</Link></li>
              {isLoggedIn && (
                <>
                  <li><Link to="/my-bookings" className={isActive('/my-bookings')}>My Bookings</Link></li>
                  <li><Link to="/profile" className={isActive('/profile')}>Profile</Link></li>
                </>
              )}
              {!isLoggedIn ? (
                <li><Link to="/login" className={isActive('/login')}>Login</Link></li>
              ) : (
                <li className="user-menu">
                  <span className="welcome-text">
                    Hello, {currentUser?.firstName || 'User'}
                  </span>
                  <button onClick={handleLogout} className="logout-btn">Logout</button>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;