import React, { useState } from 'react';

const Payment = ({ bookingDetails, onPaymentSubmit, onBack }) => {
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: ''
  });
  const [billingAddress, setBillingAddress] = useState({
    address: '',
    city: '',
    country: '',
    zipCode: ''
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleCardChange = (field, value) => {
    setCardDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddressChange = (field, value) => {
    setBillingAddress(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!agreedToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }

    const paymentData = {
      method: paymentMethod,
      cardDetails: paymentMethod === 'credit-card' ? cardDetails : null,
      billingAddress,
      amount: bookingDetails.totalAmount
    };

    onPaymentSubmit(paymentData);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return value;
  };

  return (
    <div className="payment-section">
      <h3>Payment Details</h3>
      
      <div className="booking-summary-card">
        <h4>Booking Summary</h4>
        <div className="summary-details">
          <p><strong>Flight:</strong> {bookingDetails.flight.origin} to {bookingDetails.flight.destination}</p>
          <p><strong>Passengers:</strong> {bookingDetails.passengers.length}</p>
          <p><strong>Seats:</strong> {bookingDetails.seats.join(', ')}</p>
          <p><strong>Total Amount:</strong> ${bookingDetails.totalAmount}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="payment-methods">
          <h4>Select Payment Method</h4>
          <div className="method-options">
            <label className="method-option">
              <input
                type="radio"
                value="credit-card"
                checked={paymentMethod === 'credit-card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit/Debit Card
            </label>
            <label className="method-option">
              <input
                type="radio"
                value="paypal"
                checked={paymentMethod === 'paypal'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              PayPal
            </label>
            <label className="method-option">
              <input
                type="radio"
                value="apple-pay"
                checked={paymentMethod === 'apple-pay'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Apple Pay
            </label>
          </div>
        </div>

        {paymentMethod === 'credit-card' && (
          <div className="card-details">
            <h4>Card Information</h4>
            
            <div className="form-group">
              <label>Card Number *</label>
              <input
                type="text"
                value={cardDetails.cardNumber}
                onChange={(e) => handleCardChange('cardNumber', formatCardNumber(e.target.value))}
                className="form-control"
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date *</label>
                <input
                  type="text"
                  value={cardDetails.expiryDate}
                  onChange={(e) => handleCardChange('expiryDate', formatExpiryDate(e.target.value))}
                  className="form-control"
                  placeholder="MM/YY"
                  maxLength="5"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>CVV *</label>
                <input
                  type="text"
                  value={cardDetails.cvv}
                  onChange={(e) => handleCardChange('cvv', e.target.value.replace(/\D/g, '').substring(0, 3))}
                  className="form-control"
                  placeholder="123"
                  maxLength="3"
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Card Holder Name *</label>
              <input
                type="text"
                value={cardDetails.cardHolder}
                onChange={(e) => handleCardChange('cardHolder', e.target.value)}
                className="form-control"
                placeholder="John Doe"
                required
              />
            </div>
          </div>
        )}

        <div className="billing-address">
          <h4>Billing Address</h4>
          
          <div className="form-group">
            <label>Address *</label>
            <input
              type="text"
              value={billingAddress.address}
              onChange={(e) => handleAddressChange('address', e.target.value)}
              className="form-control"
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                value={billingAddress.city}
                onChange={(e) => handleAddressChange('city', e.target.value)}
                className="form-control"
                required
              />
            </div>
            
            <div className="form-group">
              <label>ZIP Code *</label>
              <input
                type="text"
                value={billingAddress.zipCode}
                onChange={(e) => handleAddressChange('zipCode', e.target.value)}
                className="form-control"
                required
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Country *</label>
            <select
              value={billingAddress.country}
              onChange={(e) => handleAddressChange('country', e.target.value)}
              className="form-control"
              required
            >
              <option value="">Select Country</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="AU">Australia</option>
            </select>
          </div>
        </div>

        <div className="terms-agreement">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              required
            />
            I agree to the <a href="#terms">Terms and Conditions</a> and <a href="#privacy">Privacy Policy</a>
          </label>
        </div>

        <div className="payment-actions">
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            Back to Seat Selection
          </button>
          <button type="submit" className="btn btn-primary">
            Confirm Payment - ${bookingDetails.totalAmount}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Payment;