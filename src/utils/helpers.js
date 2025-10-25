// Format currency
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

// Format date
export const formatDate = (dateString, options = {}) => {
  const defaultOptions = {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  
  return new Date(dateString).toLocaleDateString('en-US', { ...defaultOptions, ...options });
};

// Format time
export const formatTime = (dateString, options = {}) => {
  const defaultOptions = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };
  
  return new Date(dateString).toLocaleTimeString('en-US', { ...defaultOptions, ...options });
};

// Calculate duration
export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

// Generate random confirmation number
export const generateConfirmationNumber = (prefix = 'SKW') => {
  return `${prefix}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate phone number (basic)
export const validatePhone = (phone) => {
  const re = /^[\+]?[1-9][\d]{0,15}$/;
  return re.test(phone.replace(/[\s\-\(\)]/g, ''));
};

// Format card number for display
export const formatCardNumber = (cardNumber) => {
  return cardNumber.replace(/\s+/g, '').replace(/(\d{4})/g, '$1 ').trim();
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Calculate total price
export const calculateTotalPrice = (basePrice, passengers, seats, taxes = 45) => {
  const seatFees = seats.length * 50; // $50 per window seat
  return (basePrice * passengers) + taxes + seatFees;
};

// Check if flight is upcoming
export const isUpcomingFlight = (departureTime) => {
  return new Date(departureTime) > new Date();
};

// Get flight status
export const getFlightStatus = (departureTime) => {
  const now = new Date();
  const departure = new Date(departureTime);
  
  if (departure > now) return 'Scheduled';
  if (departure <= now && departure > new Date(now.getTime() - 6 * 60 * 60 * 1000)) return 'In Air';
  return 'Landed';
};