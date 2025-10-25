import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/common/LoadingSpinner';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    // Simulate API call to fetch user bookings
    setTimeout(() => {
      setBookings(mockBookings);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 'upcoming') {
      return new Date(booking.flight.departureTime) > new Date();
    } else if (activeTab === 'past') {
      return new Date(booking.flight.departureTime) <= new Date();
    }
    return true;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  if (loading) {
    return (
      <div className="container">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="my-bookings-page">
      <div className="container">
        <div className="page-header">
          <h1>My Bookings</h1>
          <p>Manage your upcoming trips and view past bookings</p>
        </div>

        <div className="bookings-tabs">
          <button 
            className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming Trips
          </button>
          <button 
            className={`tab ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >
            Past Trips
          </button>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="no-bookings">
            <h3>No {activeTab} bookings found</h3>
            <p>
              {activeTab === 'upcoming' 
                ? "You don't have any upcoming trips. Start planning your next adventure!"
                : "You haven't taken any trips with us yet."
              }
            </p>
            {activeTab === 'upcoming' && (
              <Link to="/" className="btn btn-primary">
                Book a Flight
              </Link>
            )}
          </div>
        ) : (
          <div className="bookings-list">
            {filteredBookings.map(booking => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <div className="booking-info">
                    <h3>{booking.flight.origin} → {booking.flight.destination}</h3>
                    <p className="booking-date">{formatDate(booking.flight.departureTime)}</p>
                    <p className="booking-reference">Reference: {booking.confirmationNumber}</p>
                  </div>
                  <div className="booking-status">
                    <span className={`status ${new Date(booking.flight.departureTime) > new Date() ? 'upcoming' : 'completed'}`}>
                      {new Date(booking.flight.departureTime) > new Date() ? 'Upcoming' : 'Completed'}
                    </span>
                  </div>
                </div>

                <div className="booking-details">
                  <div className="flight-info">
                    <div className="flight-times">
                      <span className="time">{formatTime(booking.flight.departureTime)}</span>
                      <span className="airport">{booking.flight.origin} ({booking.flight.originCode})</span>
                    </div>
                    <div className="flight-duration">
                      {Math.floor(booking.flight.duration / 60)}h {booking.flight.duration % 60}m
                    </div>
                    <div className="flight-times">
                      <span className="time">{formatTime(booking.flight.arrivalTime)}</span>
                      <span className="airport">{booking.flight.destination} ({booking.flight.destinationCode})</span>
                    </div>
                  </div>

                  <div className="passenger-info">
                    <h4>Passengers</h4>
                    <div className="passengers-list">
                      {booking.passengers.map((passenger, index) => (
                        <div key={index} className="passenger">
                          {passenger.firstName} {passenger.lastName} 
                          <span className="seat">Seat: {booking.seats[index]}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="booking-actions">
                    <button className="btn btn-secondary">
                      View Details
                    </button>
                    {new Date(booking.flight.departureTime) > new Date() && (
                      <button className="btn btn-primary">
                        Manage Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Mock data for demonstration
const mockBookings = [
  {
    id: 1,
    confirmationNumber: 'SKW123456',
    flight: {
      origin: 'New York',
      originCode: 'JFK',
      destination: 'Los Angeles',
      destinationCode: 'LAX',
      departureTime: '2024-06-15T08:00:00',
      arrivalTime: '2024-06-15T11:00:00',
      duration: 300,
      airline: 'SkyWings Airlines',
      flightNumber: 'SW123',
      class: 'Economy',
      price: 299
    },
    passengers: [
      { firstName: 'John', lastName: 'Doe' },
      { firstName: 'Jane', lastName: 'Doe' }
    ],
    seats: ['15A', '15B'],
    totalAmount: 394.00
  },
  {
    id: 2,
    confirmationNumber: 'SKW789012',
    flight: {
      origin: 'Chicago',
      originCode: 'ORD',
      destination: 'Miami',
      destinationCode: 'MIA',
      departureTime: '2024-03-10T14:30:00',
      arrivalTime: '2024-03-10T17:45:00',
      duration: 195,
      airline: 'SkyWings Airlines',
      flightNumber: 'SW456',
      class: 'Business',
      price: 599
    },
    passengers: [
      { firstName: 'John', lastName: 'Doe' }
    ],
    seats: ['4A'],
    totalAmount: 694.00
  }
];

export default MyBookings;