import React from 'react';

const PassengerForm = ({ passengers = [], onChange, errors }) => {
  // Safe default for passengers
  const safePassengers = passengers || [];

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...safePassengers];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value
    };
    onChange(updatedPassengers);
  };

  return (
    <div className="passenger-form">
      <h3>Passenger Details</h3>
      
      {safePassengers.map((passenger, index) => (
        <div key={index} className="passenger-section">
          <h4>Passenger {index + 1}</h4>
          
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input
                type="text"
                value={passenger.firstName || ''}
                onChange={(e) => handlePassengerChange(index, 'firstName', e.target.value)}
                className="form-control"
                required
              />
              {errors?.[index]?.firstName && (
                <span className="error">{errors[index].firstName}</span>
              )}
            </div>
            
            <div className="form-group">
              <label>Last Name *</label>
              <input
                type="text"
                value={passenger.lastName || ''}
                onChange={(e) => handlePassengerChange(index, 'lastName', e.target.value)}
                className="form-control"
                required
              />
              {errors?.[index]?.lastName && (
                <span className="error">{errors[index].lastName}</span>
              )}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Date of Birth *</label>
              <input
                type="date"
                value={passenger.dateOfBirth || ''}
                onChange={(e) => handlePassengerChange(index, 'dateOfBirth', e.target.value)}
                className="form-control"
                required
              />
              {errors?.[index]?.dateOfBirth && (
                <span className="error">{errors[index].dateOfBirth}</span>
              )}
            </div>
            
            <div className="form-group">
              <label>Gender *</label>
              <select
                value={passenger.gender || ''}
                onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                className="form-control"
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors?.[index]?.gender && (
                <span className="error">{errors[index].gender}</span>
              )}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                value={passenger.email || ''}
                onChange={(e) => handlePassengerChange(index, 'email', e.target.value)}
                className="form-control"
                required
              />
              {errors?.[index]?.email && (
                <span className="error">{errors[index].email}</span>
              )}
            </div>
            
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                value={passenger.phone || ''}
                onChange={(e) => handlePassengerChange(index, 'phone', e.target.value)}
                className="form-control"
                required
              />
              {errors?.[index]?.phone && (
                <span className="error">{errors[index].phone}</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PassengerForm;