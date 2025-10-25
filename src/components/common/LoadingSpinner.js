import React from 'react';

const LoadingSpinner = ({ size = 'medium' }) => {
  const spinnerSizes = {
    small: '20px',
    medium: '40px',
    large: '60px'
  };

  return (
    <div className="loading-spinner">
      <div 
        className="spinner" 
        style={{ 
          width: spinnerSizes[size], 
          height: spinnerSizes[size] 
        }}
      ></div>
    </div>
  );
};

export default LoadingSpinner;