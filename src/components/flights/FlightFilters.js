import React from 'react';

const FlightFilters = ({ filters, onFilterChange }) => {
  const airlines = ['SkyWings Airlines', 'Global Airways', 'Oceanic Airlines', 'Continental Express'];
  
  const handleFilterChange = (filterType, value) => {
    console.log('Filter changed:', filterType, value); // Debug log
    onFilterChange(filterType, value);
  };

  const handlePriceChange = (value) => {
    onFilterChange('maxPrice', parseInt(value));
  };

  const handleDurationChange = (value) => {
    onFilterChange('duration', parseInt(value));
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  // Count flights for each category (you would get this from actual data)
  const getStopCount = (stopType) => {
    const counts = {
      'nonstop': Math.floor(Math.random() * 50) + 100,
      '1stop': Math.floor(Math.random() * 30) + 50,
      '2plus': Math.floor(Math.random() * 20) + 20
    };
    return counts[stopType] || 0;
  };

  const getAirlineCount = (airline) => {
    const counts = {
      'SkyWings Airlines': Math.floor(Math.random() * 40) + 80,
      'Global Airways': Math.floor(Math.random() * 30) + 60,
      'Oceanic Airlines': Math.floor(Math.random() * 25) + 40,
      'Continental Express': Math.floor(Math.random() * 20) + 30
    };
    return counts[airline] || 0;
  };

  return (
    <div className="flight-filters">
      {/* Price Range Filter */}
      <div className="filter-group">
        <div className="filter-header">
          <h4>Price Range</h4>
          <span className="filter-value">Up to ${filters.maxPrice}</span>
        </div>
        <input
          type="range"
          min="50"
          max="2000"
          step="50"
          value={filters.maxPrice}
          onChange={(e) => handlePriceChange(e.target.value)}
          className="price-slider"
        />
        <div className="price-labels">
          <span>$50</span>
          <span>$2000</span>
        </div>
      </div>

      {/* Stops Filter - Fixed */}
      <div className="filter-group">
        <h4>Stops</h4>
        {[
          { value: 'nonstop', label: 'Non-stop' },
          { value: '1stop', label: '1 Stop' },
          { value: '2plus', label: '2+ Stops' }
        ].map(stop => (
          <label key={stop.value} className="filter-option">
            <input
              type="checkbox"
              checked={filters.stops.includes(stop.value)}
              onChange={(e) => {
                const isChecked = e.target.checked;
                let newStops;
                if (isChecked) {
                  newStops = [...filters.stops, stop.value];
                } else {
                  newStops = filters.stops.filter(s => s !== stop.value);
                }
                handleFilterChange('stops', newStops);
              }}
            />
            <span className="checkmark"></span>
            <span className="option-label">{stop.label}</span>
            <span className="option-count">{getStopCount(stop.value)}</span>
          </label>
        ))}
      </div>

      {/* Airlines Filter - Fixed */}
      <div className="filter-group">
        <h4>Airlines</h4>
        {airlines.map(airline => (
          <label key={airline} className="filter-option">
            <input
              type="checkbox"
              checked={filters.airlines.includes(airline)}
              onChange={(e) => {
                const isChecked = e.target.checked;
                let newAirlines;
                if (isChecked) {
                  newAirlines = [...filters.airlines, airline];
                } else {
                  newAirlines = filters.airlines.filter(a => a !== airline);
                }
                handleFilterChange('airlines', newAirlines);
              }}
            />
            <span className="checkmark"></span>
            <span className="option-label">{airline}</span>
            <span className="option-count">{getAirlineCount(airline)}</span>
          </label>
        ))}
      </div>

      {/* Duration Filter */}
      <div className="filter-group">
        <div className="filter-header">
          <h4>Max Duration</h4>
          <span className="filter-value">{formatDuration(filters.duration)}</span>
        </div>
        <input
          type="range"
          min="60"
          max="1200"
          step="60"
          value={filters.duration}
          onChange={(e) => handleDurationChange(e.target.value)}
          className="duration-slider"
        />
        <div className="duration-labels">
          <span>1h</span>
          <span>20h</span>
        </div>
      </div>

      {/* Departure Time Filter */}
      <div className="filter-group">
        <h4>Departure Time</h4>
        {[
          { value: 'morning', label: 'Morning (6AM - 12PM)' },
          { value: 'afternoon', label: 'Afternoon (12PM - 6PM)' },
          { value: 'evening', label: 'Evening (6PM - 12AM)' },
          { value: 'night', label: 'Night (12AM - 6AM)' }
        ].map(time => (
          <label key={time.value} className="filter-option">
            <input
              type="checkbox"
              checked={filters.times.includes(time.value)}
              onChange={(e) => {
                const isChecked = e.target.checked;
                let newTimes;
                if (isChecked) {
                  newTimes = [...filters.times, time.value];
                } else {
                  newTimes = filters.times.filter(t => t !== time.value);
                }
                handleFilterChange('times', newTimes);
              }}
            />
            <span className="checkmark"></span>
            <span className="option-label">{time.label}</span>
            <span className="option-count">{Math.floor(Math.random() * 30) + 20}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default FlightFilters;