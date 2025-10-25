import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FlightList from '../components/flights/FlightList';
import FlightFilters from '../components/flights/FlightFilters';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { searchFlights } from '../services/api';
import { mockFlights, mockAirports } from '../services/mockData';

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('price');
  const [showFilters, setShowFilters] = useState(false);
  const [searchCriteria, setSearchCriteria] = useState({});
  
  const [filters, setFilters] = useState({
    stops: [],
    airlines: [],
    maxPrice: 2000,
    times: [],
    duration: 1200,
    airports: []
  });

  const searchParams = new URLSearchParams(location.search);

  useEffect(() => {
    // Extract search criteria from URL
    const criteria = {
      origin: searchParams.get('origin'),
      destination: searchParams.get('destination'),
      departureDate: searchParams.get('departureDate'),
      passengers: searchParams.get('passengers') || 1,
      class: searchParams.get('class') || 'economy'
    };
    setSearchCriteria(criteria);
    fetchFlights(criteria);
  }, [location.search]);

  useEffect(() => {
    applyFiltersAndSort();
  }, [flights, filters, sortBy]);

  // Enhanced fetchFlights function with better search logic
  const fetchFlights = async (criteria) => {
    setLoading(true);
    try {
      // Simulate API call with mock data
      setTimeout(() => {
        let filtered = [...mockFlights];
        
        // Enhanced search logic with better matching
        if (criteria.origin && criteria.origin.trim() !== '') {
          filtered = filtered.filter(flight => {
            const originMatch = flight.origin.toLowerCase().includes(criteria.origin.toLowerCase()) ||
                              flight.originCode.toLowerCase().includes(criteria.origin.toLowerCase());
            
            // Handle city name variations
            const cityVariations = {
              'new york': ['new york', 'ny', 'nyc'],
              'los angeles': ['los angeles', 'la', 'lax'],
              'chicago': ['chicago', 'chi'],
              'miami': ['miami', 'mia'],
              'san francisco': ['san francisco', 'sf', 'sfo'],
              'london': ['london', 'lhr', 'lgw'],
              'paris': ['paris', 'cdg', 'ory'],
              'tokyo': ['tokyo', 'tyo', 'hnd', 'nrt'],
              'dubai': ['dubai', 'dxb'],
              'sydney': ['sydney', 'syd'],
              'hyderabad': ['hyderabad', 'hyd'],
              'vishakhapatnam': ['vishakhapatnam', 'vizag', 'vtz']
            };
            
            // Check for variations
            for (const [city, variations] of Object.entries(cityVariations)) {
              if (variations.some(variation => criteria.origin.toLowerCase().includes(variation))) {
                return flight.origin.toLowerCase().includes(city);
              }
            }
            
            return originMatch;
          });
        }
        
        if (criteria.destination && criteria.destination.trim() !== '') {
          filtered = filtered.filter(flight => {
            const destMatch = flight.destination.toLowerCase().includes(criteria.destination.toLowerCase()) ||
                             flight.destinationCode.toLowerCase().includes(criteria.destination.toLowerCase());
            
            // Handle city name variations for destination too
            const cityVariations = {
              'new york': ['new york', 'ny', 'nyc'],
              'los angeles': ['los angeles', 'la', 'lax'],
              'chicago': ['chicago', 'chi'],
              'miami': ['miami', 'mia'],
              'san francisco': ['san francisco', 'sf', 'sfo'],
              'london': ['london', 'lhr', 'lgw'],
              'paris': ['paris', 'cdg', 'ory'],
              'tokyo': ['tokyo', 'tyo', 'hnd', 'nrt'],
              'dubai': ['dubai', 'dxb'],
              'sydney': ['sydney', 'syd'],
              'hyderabad': ['hyderabad', 'hyd'],
              'vishakhapatnam': ['vishakhapatnam', 'vizag', 'vtz']
            };
            
            // Check for variations
            for (const [city, variations] of Object.entries(cityVariations)) {
              if (variations.some(variation => criteria.destination.toLowerCase().includes(variation))) {
                return flight.destination.toLowerCase().includes(city);
              }
            }
            
            return destMatch;
          });
        }

        // If no origin specified, show popular routes from major cities
        if (!criteria.origin || criteria.origin.trim() === '') {
          const majorCities = ['New York', 'Los Angeles', 'Chicago', 'Miami', 'San Francisco'];
          filtered = filtered.filter(flight => majorCities.includes(flight.origin));
        }

        // Filter by class if provided and not economy (show all for economy)
        if (criteria.class && criteria.class !== 'economy') {
          filtered = filtered.filter(flight => 
            flight.class.toLowerCase() === criteria.class.toLowerCase()
          );
        }

        // Fallback: if no results, show some popular flights
        if (filtered.length === 0) {
          filtered = mockFlights.filter(flight => 
            flight.destination.toLowerCase().includes('london') || 
            flight.destination.toLowerCase().includes('paris') ||
            flight.destination.toLowerCase().includes('new york') ||
            flight.destination.toLowerCase().includes(criteria.destination?.toLowerCase() || '')
          ).slice(0, 8);
        }

        setFlights(filtered);
        setLoading(false);
      }, 1500);
    } catch (error) {
      console.error('Error fetching flights:', error);
      setLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...flights];

    // Apply filters
    filtered = applyFilters(filtered);
    
    // Apply sorting
    filtered = sortFlights(filtered, sortBy);

    setFilteredFlights(filtered);
  };

  const applyFilters = (flightsList) => {
    let result = [...flightsList];

    // Filter by stops
    if (filters.stops.length > 0) {
      result = result.filter(flight => {
        if (filters.stops.includes('nonstop') && flight.stops === 0) return true;
        if (filters.stops.includes('1stop') && flight.stops === 1) return true;
        if (filters.stops.includes('2plus') && flight.stops >= 2) return true;
        return false;
      });
    }

    // Filter by airlines
    if (filters.airlines.length > 0) {
      result = result.filter(flight => 
        filters.airlines.includes(flight.airline)
      );
    }

    // Filter by price
    result = result.filter(flight => flight.price <= filters.maxPrice);

    // Filter by duration
    result = result.filter(flight => flight.duration <= filters.duration);

    // Filter by departure time
    if (filters.times.length > 0) {
      result = result.filter(flight => {
        const departureHour = new Date(flight.departureTime).getHours();
        if (filters.times.includes('morning') && departureHour >= 6 && departureHour < 12) return true;
        if (filters.times.includes('afternoon') && departureHour >= 12 && departureHour < 18) return true;
        if (filters.times.includes('evening') && departureHour >= 18 && departureHour < 24) return true;
        if (filters.times.includes('night') && (departureHour >= 0 && departureHour < 6)) return true;
        return false;
      });
    }

    return result;
  };

  const sortFlights = (flightsList, sortType) => {
    const sorted = [...flightsList];
    switch (sortType) {
      case 'price':
        return sorted.sort((a, b) => a.price - b.price);
      case 'duration':
        return sorted.sort((a, b) => a.duration - b.duration);
      case 'departure':
        return sorted.sort((a, b) => new Date(a.departureTime) - new Date(b.departureTime));
      case 'arrival':
        return sorted.sort((a, b) => new Date(a.arrivalTime) - new Date(b.arrivalTime));
      default:
        return sorted;
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handleSelectFlight = (flight) => {
    const queryParams = new URLSearchParams({
      passengers: searchCriteria.passengers,
      class: searchCriteria.class
    });
    navigate(`/booking/${flight.id}?${queryParams.toString()}`);
  };

  const handleModifySearch = () => {
    navigate('/');
  };

  const clearAllFilters = () => {
    setFilters({
      stops: [],
      airlines: [],
      maxPrice: 2000,
      times: [],
      duration: 1200,
      airports: []
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.stops.length > 0) count++;
    if (filters.airlines.length > 0) count++;
    if (filters.maxPrice < 2000) count++;
    if (filters.times.length > 0) count++;
    if (filters.duration < 1200) count++;
    return count;
  };

  if (loading) {
    return (
      <div className="search-results-loading">
        <div className="container">
          <LoadingSpinner />
          <div className="loading-text">
            <h3>Finding the best flights for you...</h3>
            <p>Searching through thousands of options</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results-page">
      <div className="container">
        {/* Search Header */}
        <div className="search-header">
          <div className="search-info">
            <h1>Flight Search Results</h1>
            <div className="search-criteria">
              <div className="criteria-item">
                <span className="criteria-label">Route:</span>
                <span className="criteria-value">
                  {searchCriteria.origin || 'Anywhere'} → {searchCriteria.destination || 'Anywhere'}
                </span>
              </div>
              <div className="criteria-item">
                <span className="criteria-label">Date:</span>
                <span className="criteria-value">
                  {searchCriteria.departureDate ? new Date(searchCriteria.departureDate).toLocaleDateString() : 'Any date'}
                </span>
              </div>
              <div className="criteria-item">
                <span className="criteria-label">Passengers:</span>
                <span className="criteria-value">
                  {searchCriteria.passengers} {searchCriteria.passengers == 1 ? 'passenger' : 'passengers'}
                </span>
              </div>
              <div className="criteria-item">
                <span className="criteria-label">Class:</span>
                <span className="criteria-value">
                  {searchCriteria.class ? searchCriteria.class.charAt(0).toUpperCase() + searchCriteria.class.slice(1) : 'Economy'}
                </span>
              </div>
            </div>
          </div>
          <button className="btn btn-outline modify-search-btn" onClick={handleModifySearch}>
            Modify Search
          </button>
        </div>

        {/* Results Summary Bar */}
        <div className="results-summary-bar">
          <div className="results-count">
            <strong>{filteredFlights.length}</strong> flights found
            {getActiveFiltersCount() > 0 && (
              <span className="active-filters">
                ({getActiveFiltersCount()} filter{getActiveFiltersCount() > 1 ? 's' : ''} applied)
              </span>
            )}
          </div>
          
          <div className="results-controls">
            <button 
              className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <span className="filter-icon">⚙️</span>
              Filters {getActiveFiltersCount() > 0 && `(${getActiveFiltersCount()})`}
            </button>
            
            <div className="sort-control">
              <label htmlFor="sort-select">Sort by:</label>
              <select 
                id="sort-select"
                value={sortBy} 
                onChange={handleSortChange}
                className="sort-select"
              >
                <option value="price">Price (Lowest)</option>
                <option value="duration">Duration (Shortest)</option>
                <option value="departure">Departure Time</option>
                <option value="arrival">Arrival Time</option>
              </select>
            </div>
          </div>
        </div>

        <div className="results-layout">
          {/* Filters Sidebar */}
          <aside className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
            <div className="filters-header">
              <h3>Filters</h3>
              <button className="clear-filters-btn" onClick={clearAllFilters}>
                Clear All
              </button>
            </div>
            <FlightFilters 
              filters={filters} 
              onFilterChange={handleFilterChange} 
            />
          </aside>

          {/* Main Results */}
          <main className="results-main">
            <FlightList 
              flights={filteredFlights}
              loading={false}
              onSelectFlight={handleSelectFlight}
              sortBy={sortBy}
            />
            
            {filteredFlights.length === 0 && !loading && (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No flights match your search criteria</h3>
                <p>Try adjusting your filters or search parameters</p>
                <button className="btn btn-primary" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>

        {/* Quick Search Tips */}
        <div className="search-tips">
          <h4>💡 Search Tips</h4>
          <ul>
            <li>Be flexible with your travel dates for better prices</li>
            <li>Consider nearby airports for more options</li>
            <li>Book in advance for the best deals</li>
            <li>Morning flights are often cheaper</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;