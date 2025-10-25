import React, { useState } from 'react';

const SeatSelection = ({ selectedSeats, onSeatSelect, flight, passengers = [] }) => {
  const [seats] = useState(generateSeatMap());

  // Safe default for passengers
  const safePassengers = passengers || [];

  function generateSeatMap() {
    const rows = 25;
    const seatsPerRow = 6;
    const seatMap = [];
    const seatLetters = ['A', 'B', 'C', 'D', 'E', 'F'];
    
    for (let row = 1; row <= rows; row++) {
      const rowSeats = [];
      
      for (let seat = 0; seat < seatsPerRow; seat++) {
        const seatNumber = `${row}${seatLetters[seat]}`;
        const isAvailable = Math.random() > 0.3;
        const isEmergencyExit = row === 12 || row === 13;
        const isExtraLegroom = row >= 5 && row <= 8;
        
        let type = 'standard';
        let price = 0;
        
        if (seat < 2 || seat > 3) {
          type = 'window';
          price = 50;
        } else {
          type = 'aisle';
        }
        
        if (isExtraLegroom) {
          type = 'extra-legroom';
          price += 75;
        }
        
        if (isEmergencyExit) {
          type = 'emergency-exit';
          price += 100;
        }

        rowSeats.push({
          number: seatNumber,
          available: isAvailable,
          type: type,
          price: price,
          emergencyExit: isEmergencyExit,
          extraLegroom: isExtraLegroom
        });
      }
      
      seatMap.push(rowSeats);
    }
    
    return seatMap;
  }

  const handleSeatClick = (seat) => {
    if (!seat.available) return;
    
    if (selectedSeats.includes(seat.number)) {
      onSeatSelect(selectedSeats.filter(s => s !== seat.number));
    } else {
      if (selectedSeats.length >= safePassengers.length) {
        alert(`You can only select ${safePassengers.length} seats for ${safePassengers.length} passenger(s)`);
        return;
      }
      onSeatSelect([...selectedSeats, seat.number]);
    }
  };

  const getSeatClass = (seat) => {
    let className = 'seat';
    if (!seat.available) className += ' occupied';
    if (selectedSeats.includes(seat.number)) className += ' selected';
    if (seat.type === 'window') className += ' window';
    if (seat.type === 'extra-legroom') className += ' extra-legroom';
    if (seat.type === 'emergency-exit') className += ' emergency-exit';
    return className;
  };

  const totalSeatFees = selectedSeats.reduce((total, seatNumber) => {
    const seat = seats.flat().find(s => s.number === seatNumber);
    return total + (seat ? seat.price : 0);
  }, 0);

  return (
    <div className="seat-selection">
      <div className="seat-selection-header">
        <h2>Select Your Seats</h2>
        <p>Choose seats for {safePassengers.length} passenger(s)</p>
      </div>

      <div className="aircraft-layout">
        <div className="cockpit-section">
          <div className="cockpit">Flight Deck</div>
        </div>

        <div className="cabin-section">
          <div className="business-class">
            <div className="class-label">Business Class</div>
            <div className="seats-grid">
              {seats.slice(0, 4).map((row, rowIndex) => (
                <div key={rowIndex} className="seat-row">
                  <div className="row-number">{rowIndex + 1}</div>
                  {row.map((seat, seatIndex) => (
                    <div
                      key={seatIndex}
                      className={getSeatClass(seat)}
                      onClick={() => handleSeatClick(seat)}
                      title={`Seat ${seat.number} - ${seat.type.replace('-', ' ')} - $${seat.price > 0 ? '+' + seat.price : 'Standard'}`}
                    >
                      <span className="seat-number">{seat.number}</span>
                      {seat.price > 0 && <span className="seat-price">+${seat.price}</span>}
                    </div>
                  ))}
                  <div className="row-number">{rowIndex + 1}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="divider"></div>

          <div className="economy-class">
            <div className="class-label">Economy Class</div>
            <div className="seats-grid">
              {seats.slice(4).map((row, rowIndex) => (
                <div key={rowIndex} className="seat-row">
                  <div className="row-number">{rowIndex + 5}</div>
                  {row.map((seat, seatIndex) => (
                    <div
                      key={seatIndex}
                      className={getSeatClass(seat)}
                      onClick={() => handleSeatClick(seat)}
                      title={`Seat ${seat.number} - ${seat.type.replace('-', ' ')} - $${seat.price > 0 ? '+' + seat.price : 'Standard'}`}
                    >
                      <span className="seat-number">{seat.number}</span>
                      {seat.price > 0 && <span className="seat-price">+${seat.price}</span>}
                    </div>
                  ))}
                  <div className="row-number">{rowIndex + 5}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="aisle-labels">
          <div className="aisle-label left">Window</div>
          <div className="aisle-label center">Aisle</div>
          <div className="aisle-label right">Window</div>
        </div>
      </div>

      <div className="seat-selection-footer">
        <div className="selected-seats-info">
          <h4>Selected Seats: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</h4>
          <p>Total Seat Fees: ${totalSeatFees}</p>
        </div>

        <div className="seat-legend">
          <div className="legend-item">
            <div className="seat available"></div>
            <span>Available</span>
          </div>
          <div className="legend-item">
            <div className="seat selected"></div>
            <span>Selected</span>
          </div>
          <div className="legend-item">
            <div className="seat occupied"></div>
            <span>Occupied</span>
          </div>
          <div className="legend-item">
            <div className="seat window"></div>
            <span>Window (+$50)</span>
          </div>
          <div className="legend-item">
            <div className="seat extra-legroom"></div>
            <span>Extra Legroom (+$75)</span>
          </div>
          <div className="legend-item">
            <div className="seat emergency-exit"></div>
            <span>Emergency Exit (+$100)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;