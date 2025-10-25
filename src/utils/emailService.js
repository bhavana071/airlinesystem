// Mock email service - in a real app, you'd integrate with SendGrid, Mailgun, etc.
export const emailService = {
  sendBookingConfirmation: async (booking, userEmail) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Email sent to:', userEmail);
        console.log('Booking details:', booking);
        
        // In a real app, you would:
        // 1. Call your backend API
        // 2. Backend would send email using services like SendGrid, Mailgun, etc.
        // 3. Return success/error response
        
        resolve({
          success: true,
          message: 'Booking confirmation email sent successfully!',
          emailId: `email_${Date.now()}`
        });
      }, 2000);
    });
  },

  sendItinerary: async (booking, userEmail) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Itinerary email sent to:', userEmail);
        console.log('Itinerary details:', booking);
        
        resolve({
          success: true,
          message: 'Itinerary email sent successfully!',
          emailId: `itinerary_${Date.now()}`
        });
      }, 2000);
    });
  }
};

// Email template generator
export const emailTemplates = {
  generateBookingConfirmation: (booking) => {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007bff;">Booking Confirmed! 🎉</h2>
        <p>Dear ${booking.passengers[0]?.firstName || 'Valued Customer'},</p>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3>Flight Details</h3>
          <p><strong>${booking.flight.origin} → ${booking.flight.destination}</strong></p>
          <p>Date: ${new Date(booking.flight.departureTime).toLocaleDateString()}</p>
          <p>Time: ${new Date(booking.flight.departureTime).toLocaleTimeString()}</p>
          <p>Booking Reference: <strong>${booking.confirmationNumber}</strong></p>
        </div>
        
        <p>Thank you for choosing SkyWings Airlines!</p>
      </div>
    `;
  }
};