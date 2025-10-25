import React from 'react';
import { useNavigate } from 'react-router-dom';

const FlightCard = ({ flight, onSelect }) => {
  const navigate = useNavigate();

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleSelect = () => {
    if (onSelect) {
      onSelect(flight);
    } else {
      navigate(`/booking/${flight.id}`);
    }
  };

  return (
    <div className="flight-card">
      <div className="flight-header">
        <div className="airline-info">
          <div className="airline-logo">
            {flight.airline.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <h4>{flight.airline}</h4>
            <span className="flight-number">{flight.flightNumber}</span>
          </div>
        </div>
        <div className="flight-date">
          {formatDate(flight.departureTime)}
        </div>
      </div>

      <div className="flight-body">
        <div className="flight-time">
          <span className="time">{formatTime(flight.departureTime)}</span>
          <span className="airport">{flight.origin} ({flight.originCode})</span>
        </div>

        <div className="flight-duration">
          <div className="duration-line"></div>
          <div className="duration-text">
            {formatDuration(flight.duration)}
          </div>
          <div className="flight-stops">
            {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
          </div>
        </div>

        <div className="flight-time">
          <span className="time">{formatTime(flight.arrivalTime)}</span>
          <span className="airport">{flight.destination} ({flight.destinationCode})</span>
        </div>
      </div>

      <div className="flight-footer">
        <div className="price-details">
          <div className="price">${flight.price}</div>
          <div className="price-note">{flight.class} • {flight.fareType}</div>
        </div>
        <button 
          className="select-btn"
          onClick={handleSelect}
        >
          Select Flight
        </button>
      </div>
    </div>
  );
};

export default FlightCard;