import React from 'react';
import FlightCard from './FlightCard';
import LoadingSpinner from '../common/LoadingSpinner';

const FlightList = ({ flights, loading, onSelectFlight }) => {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (!flights || flights.length === 0) {
    return (
      <div className="no-flights text-center">
        <h3>No flights found</h3>
        <p>Try adjusting your search criteria or browse different dates.</p>
      </div>
    );
  }

  return (
    <div className="flight-list">
      <div className="flight-count mb-3">
        <p>Found {flights.length} flights matching your criteria</p>
      </div>
      
      {flights.map(flight => (
        <FlightCard
          key={flight.id}
          flight={flight}
          onSelect={onSelectFlight}
        />
      ))}
    </div>
  );
};

export default FlightList;