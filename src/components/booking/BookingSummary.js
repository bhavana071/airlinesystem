import React, { useState } from 'react';
import { emailService } from '../../utils/emailService';

const BookingSummary = ({ booking }) => {
  const [emailStatus, setEmailStatus] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleSendEmail = async () => {
    if (!booking) return;
    
    setIsSendingEmail(true);
    setEmailStatus('Sending email...');
    
    try {
      const userEmail = booking.passengers[0]?.email;
      if (!userEmail) {
        setEmailStatus('No email address found');
        return;
      }
      
      const result = await emailService.sendBookingConfirmation(booking, userEmail);
      
      if (result.success) {
        setEmailStatus('✓ Email sent successfully!');
      } else {
        setEmailStatus('Failed to send email. Please try again.');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setEmailStatus('Error sending email. Please try again.');
    } finally {
      setIsSendingEmail(false);
    }
  };

  if (!booking) {
    return <div>No booking information available</div>;
  }

  return (
    <div className="booking-summary">
      <h3>Booking Confirmation</h3>
      
      <div className="confirmation-card">
        <div className="confirmation-header">
          <h4>Booking Confirmed! 🎉</h4>
          <div className="confirmation-number">
            Booking Reference: <strong>{booking.confirmationNumber}</strong>
          </div>
        </div>

        <div className="flight-details">
          <h5>Flight Information</h5>
          <div className="flight-summary">
            <div className="route">
              <span className="airport">{booking.flight.origin} ({booking.flight.originCode})</span>
              <span className="arrow">→</span>
              <span className="airport">{booking.flight.destination} ({booking.flight.destinationCode})</span>
            </div>
            <div className="flight-times">
              <div className="time-group">
                <span className="time">{formatTime(booking.flight.departureTime)}</span>
                <span className="date">{formatDate(booking.flight.departureTime)}</span>
              </div>
              <div className="duration">
                {formatDuration(booking.flight.duration)}
              </div>
              <div className="time-group">
                <span className="time">{formatTime(booking.flight.arrivalTime)}</span>
                <span className="date">{formatDate(booking.flight.arrivalTime)}</span>
              </div>
            </div>
            <div className="flight-info">
              <span><strong>Airline:</strong> {booking.flight.airline}</span>
              <span><strong>Flight:</strong> {booking.flight.flightNumber}</span>
              <span><strong>Class:</strong> {booking.flight.class}</span>
            </div>
          </div>
        </div>

        <div className="passenger-details">
          <h5>Passenger Details</h5>
          {booking.passengers.map((passenger, index) => (
            <div key={index} className="passenger-info">
              <strong>{passenger.firstName} {passenger.lastName}</strong>
              <span>Seat: {booking.seats[index]}</span>
            </div>
          ))}
        </div>

        <div className="payment-details">
          <h5>Payment Information</h5>
          <div className="payment-summary">
            <div className="amount-line">
              <span>Base Fare:</span>
              <span>${booking.flight.price}</span>
            </div>
            <div className="amount-line">
              <span>Taxes & Fees:</span>
              <span>${booking.taxes}</span>
            </div>
            <div className="amount-line">
              <span>Seat Selection:</span>
              <span>${booking.seatFees}</span>
            </div>
            <div className="amount-line total">
              <span><strong>Total Paid:</strong></span>
              <span><strong>${booking.totalAmount}</strong></span>
            </div>
          </div>
        </div>

        <div className="booking-actions">
          <button className="btn btn-primary" onClick={() => window.print()}>
            Print Itinerary
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleSendEmail}
            disabled={isSendingEmail}
          >
            {isSendingEmail ? 'Sending...' : 'Send to Email'}
          </button>
        </div>

        {emailStatus && (
          <div className={`email-status ${emailStatus.includes('✓') ? 'success' : 'info'}`}>
            {emailStatus}
          </div>
        )}

        <div className="important-notes">
          <h5>Important Information</h5>
          <ul>
            <li>Please arrive at the airport at least 2 hours before departure</li>
            <li>Carry a valid government-issued photo ID</li>
            <li>Check-in online 24 hours before departure or at the airport counter</li>
            <li>Baggage allowance: 1 carry-on + 1 personal item</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;