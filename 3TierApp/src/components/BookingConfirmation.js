import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import './BookingConfirmation.css';

const BookingConfirmation = () => {
  const location = useLocation();
  const { booking, property } = location.state || {};

  if (!booking || !property) {
    return (
      <div className="container">
        <div className="error">No booking information found.</div>
        <Link to="/" className="btn">Return to Home</Link>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateNights = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const nights = calculateNights(booking.startDate, booking.endDate);

  return (
    <div className="container">
      <div className="confirmation-page">
        <div className="confirmation-header">
          <div className="success-icon">✓</div>
          <h1>Booking Confirmed!</h1>
          <p>Your reservation has been successfully created.</p>
        </div>

        <div className="confirmation-content">
          <div className="booking-summary">
            <h2>Booking Summary</h2>
            
            <div className="property-info-card">
              <img src={property.image} alt={property.name} />
              <div className="property-details">
                <h3>{property.name}</h3>
                <p className="location">{property.location}</p>
                <div className="property-meta">
                  <span>{property.bedrooms} bedroom{property.bedrooms !== 1 ? 's' : ''}</span>
                  <span>{property.bathrooms} bathroom{property.bathrooms !== 1 ? 's' : ''}</span>
                  <span>Up to {property.maxGuests} guests</span>
                </div>
              </div>
            </div>

            <div className="booking-details">
              <div className="detail-row">
                <span className="label">Booking ID:</span>
                <span className="value">#{booking.id}</span>
              </div>
              <div className="detail-row">
                <span className="label">Guest Name:</span>
                <span className="value">{booking.guestName}</span>
              </div>
              <div className="detail-row">
                <span className="label">Check-in:</span>
                <span className="value">{formatDate(booking.startDate)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Check-out:</span>
                <span className="value">{formatDate(booking.endDate)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Number of Nights:</span>
                <span className="value">{nights}</span>
              </div>
              <div className="detail-row">
                <span className="label">Number of Guests:</span>
                <span className="value">{booking.guests}</span>
              </div>
              <div className="detail-row total">
                <span className="label">Total Price:</span>
                <span className="value">${booking.totalPrice || (property.price * nights)}</span>
              </div>
            </div>
          </div>

          <div className="next-steps">
            <h2>What's Next?</h2>
            <div className="steps-list">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Confirmation Email</h3>
                  <p>You'll receive a confirmation email with all the details shortly.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Property Details</h3>
                  <p>Check your email for check-in instructions and property access details.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Contact Host</h3>
                  <p>Feel free to contact the property host if you have any questions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="confirmation-actions">
          <Link to="/bookings" className="btn">View My Bookings</Link>
          <Link to="/" className="btn btn-secondary">Browse More Properties</Link>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation; 