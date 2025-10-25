import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import PassengerForm from '../components/booking/PassengerForm';
import SeatSelection from '../components/booking/SeatSelection';
import Payment from '../components/booking/Payment';
import BookingSummary from '../components/booking/BookingSummary';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getFlightDetails } from '../services/api';
import { mockFlights } from '../services/mockData';

const Booking = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Get passenger count from URL search params or default to 1
  const searchParams = new URLSearchParams(location.search);
  const passengerCount = parseInt(searchParams.get('passengers')) || 1;

  const [bookingData, setBookingData] = useState({
    passengers: Array(passengerCount).fill().map(() => ({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      email: '',
      phone: ''
    })),
    seats: [],
    payment: null
  });

  useEffect(() => {
    fetchFlightDetails();
  }, [flightId]);

  const fetchFlightDetails = async () => {
    setLoading(true);
    try {
      // In real app: const response = await getFlightDetails(flightId);
      // setFlight(response.data);
      
      setTimeout(() => {
        const foundFlight = mockFlights.find(f => f.id === parseInt(flightId));
        setFlight(foundFlight);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching flight details:', error);
      setLoading(false);
    }
  };

  const handlePassengersUpdate = (passengers) => {
    setBookingData(prev => ({
      ...prev,
      passengers: passengers || [] // Ensure passengers is never undefined
    }));
  };

  const handleSeatsUpdate = (seats) => {
    setBookingData(prev => ({
      ...prev,
      seats: seats || [] // Ensure seats is never undefined
    }));
  };

  const handlePaymentSubmit = (paymentData) => {
    const booking = {
      ...bookingData,
      payment: paymentData,
      flight: flight,
      confirmationNumber: `SKW${Date.now()}`,
      taxes: 45.00,
      seatFees: bookingData.seats.length * 50, // $50 per window seat
      totalAmount: flight.price + 45.00 + (bookingData.seats.length * 50)
    };

    // In real app, you would send this to your backend
    console.log('Booking completed:', booking);
    
    setBookingData(prev => ({ ...prev, payment: paymentData }));
    setCurrentStep(4);
  };

  const nextStep = () => {
    if (currentStep === 1) {
      // Validate passenger details
      const invalidPassenger = bookingData.passengers.find(p => !p.firstName || !p.lastName);
      if (invalidPassenger) {
        alert('Please fill in all passenger details (first name and last name are required)');
        return;
      }
    }
    
    if (currentStep === 2) {
      // Validate seat selection
      if (bookingData.seats.length !== bookingData.passengers.length) {
        alert(`Please select ${bookingData.passengers.length} seats for ${bookingData.passengers.length} passenger(s)`);
        return;
      }
    }
    
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  if (loading) {
    return (
      <div className="container">
        <LoadingSpinner />
      </div>
    );
  }

  if (!flight) {
    return (
      <div className="container">
        <div className="error-message">
          <h2>Flight not found</h2>
          <p>The flight you're looking for doesn't exist.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const steps = [
    { number: 1, title: 'Passenger Details' },
    { number: 2, title: 'Seat Selection' },
    { number: 3, title: 'Payment' },
    { number: 4, title: 'Confirmation' }
  ];

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-header">
          <h1>Complete Your Booking</h1>
          
          <div className="booking-steps">
            {steps.map(step => (
              <div 
                key={step.number} 
                className={`step ${currentStep >= step.number ? 'active' : ''} ${currentStep === step.number ? 'current' : ''}`}
              >
                <div className="step-number">{step.number}</div>
                <div className="step-title">{step.title}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="booking-content">
          <div className="booking-main">
            {currentStep === 1 && (
              <PassengerForm
                passengers={bookingData.passengers}
                onChange={handlePassengersUpdate}
              />
            )}

            {currentStep === 2 && (
              <SeatSelection
                selectedSeats={bookingData.seats}
                onSeatSelect={handleSeatsUpdate}
                flight={flight}
                passengers={bookingData.passengers} // Ensure this is passed
              />
            )}

            {currentStep === 3 && (
              <Payment
                bookingDetails={{
                  flight,
                  passengers: bookingData.passengers,
                  seats: bookingData.seats,
                  totalAmount: flight.price + 45.00 + (bookingData.seats.length * 50)
                }}
                onPaymentSubmit={handlePaymentSubmit}
                onBack={prevStep}
              />
            )}

            {currentStep === 4 && (
              <BookingSummary
                booking={{
                  ...bookingData,
                  flight,
                  confirmationNumber: `SKW${Date.now()}`,
                  taxes: 45.00,
                  seatFees: bookingData.seats.length * 50,
                  totalAmount: flight.price + 45.00 + (bookingData.seats.length * 50)
                }}
              />
            )}
          </div>

          <aside className="booking-sidebar">
            <div className="flight-summary-card">
              <h3>Flight Summary</h3>
              <div className="flight-route">
                <strong>{flight.origin} → {flight.destination}</strong>
              </div>
              <div className="flight-details">
                <p><strong>Date:</strong> {new Date(flight.departureTime).toLocaleDateString()}</p>
                <p><strong>Time:</strong> {new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                <p><strong>Duration:</strong> {Math.floor(flight.duration / 60)}h {flight.duration % 60}m</p>
                <p><strong>Class:</strong> {flight.class}</p>
                <p><strong>Passengers:</strong> {bookingData.passengers.length}</p>
              </div>
              <div className="price-breakdown">
                <h4>Price Breakdown</h4>
                <div className="breakdown-item">
                  <span>Base Fare:</span>
                  <span>${flight.price}</span>
                </div>
                <div className="breakdown-item">
                  <span>Taxes & Fees:</span>
                  <span>$45.00</span>
                </div>
                <div className="breakdown-item">
                  <span>Seat Selection:</span>
                  <span>${bookingData.seats.length * 50}</span>
                </div>
                <div className="breakdown-item total">
                  <span><strong>Total:</strong></span>
                  <span><strong>${flight.price + 45.00 + (bookingData.seats.length * 50)}</strong></span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {currentStep < 3 && (
          <div className="booking-actions">
            {currentStep > 1 && (
              <button className="btn btn-secondary" onClick={prevStep}>
                Previous
              </button>
            )}
            <button className="btn btn-primary" onClick={nextStep}>
              {currentStep === 3 ? 'Proceed to Payment' : 'Continue'}
            </button>
          </div>
        )}

        {currentStep === 4 && (
          <div className="booking-actions">
            <button className="btn btn-primary" onClick={() => navigate('/my-bookings')}>
              View My Bookings
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/')}>
              Book Another Flight
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;