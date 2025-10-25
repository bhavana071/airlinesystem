import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FlightSearch = () => {
  const [searchParams, setSearchParams] = useState({
    origin: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
    tripType: 'one-way',
    class: 'economy'
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!searchParams.origin || !searchParams.destination || !searchParams.departureDate) {
      alert('Please fill in all required fields');
      return;
    }

    // Construct query string
    const queryParams = new URLSearchParams({
      origin: searchParams.origin,
      destination: searchParams.destination,
      departureDate: searchParams.departureDate,
      passengers: searchParams.passengers,
      class: searchParams.class
    });

    if (searchParams.tripType === 'round-trip' && searchParams.returnDate) {
      queryParams.append('returnDate', searchParams.returnDate);
    }

    navigate(`/search?${queryParams.toString()}`);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flight-search">
      <div className="search-tabs">
        <button 
          className={`tab ${searchParams.tripType === 'one-way' ? 'active' : ''}`}
          onClick={() => setSearchParams(prev => ({ ...prev, tripType: 'one-way' }))}
        >
          One Way
        </button>
        <button 
          className={`tab ${searchParams.tripType === 'round-trip' ? 'active' : ''}`}
          onClick={() => setSearchParams(prev => ({ ...prev, tripType: 'round-trip' }))}
        >
          Round Trip
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="origin">From *</label>
            <input
              type="text"
              id="origin"
              name="origin"
              value={searchParams.origin}
              onChange={handleChange}
              className="form-control"
              placeholder="City or airport"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="destination">To *</label>
            <input
              type="text"
              id="destination"
              name="destination"
              value={searchParams.destination}
              onChange={handleChange}
              className="form-control"
              placeholder="City or airport"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="departureDate">Departure Date *</label>
            <input
              type="date"
              id="departureDate"
              name="departureDate"
              value={searchParams.departureDate}
              onChange={handleChange}
              className="form-control"
              min={today}
              required
            />
          </div>

          {searchParams.tripType === 'round-trip' && (
            <div className="form-group">
              <label htmlFor="returnDate">Return Date</label>
              <input
                type="date"
                id="returnDate"
                name="returnDate"
                value={searchParams.returnDate}
                onChange={handleChange}
                className="form-control"
                min={searchParams.departureDate || today}
              />
            </div>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="passengers">Passengers</label>
            <select
              id="passengers"
              name="passengers"
              value={searchParams.passengers}
              onChange={handleChange}
              className="form-control"
            >
              {[1, 2, 3, 4, 5, 6].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="class">Class</label>
            <select
              id="class"
              name="class"
              value={searchParams.class}
              onChange={handleChange}
              className="form-control"
            >
              <option value="economy">Economy</option>
              <option value="premium-economy">Premium Economy</option>
              <option value="business">Business</option>
              <option value="first">First Class</option>
            </select>
          </div>
        </div>

        <button type="submit" className="search-btn">
          Search Flights
        </button>
      </form>
    </div>
  );
};

export default FlightSearch;