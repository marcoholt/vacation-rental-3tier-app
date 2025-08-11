import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';
import './BookingsPage.css';

const BookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simulate user ID - in a real app, this would come from authentication
  const userId = 'john-doe@example.com';

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const data = await apiService.getUserBookings(userId);
        setBookings(data);
      } catch (err) {
        setError('Failed to load bookings');
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [userId]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-default';
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading your bookings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="bookings-page">
        <div className="bookings-header">
          <h1>My Bookings</h1>
          <p>Manage your upcoming and past reservations</p>
        </div>

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <div className="no-bookings-icon">📅</div>
            <h2>No bookings yet</h2>
            <p>Start exploring amazing properties and make your first booking!</p>
            <Link to="/" className="btn">Browse Properties</Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-image">
                  <img 
                    src={`https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&h=300&fit=crop`} 
                    alt={booking.propertyName} 
                  />
                </div>
                
                <div className="booking-content">
                  <div className="booking-header">
                    <h3>{booking.propertyName}</h3>
                    <span className={`status ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                  
                  <div className="booking-details">
                    <div className="detail-item">
                      <span className="label">Booking ID:</span>
                      <span className="value">#{booking.id}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Guest:</span>
                      <span className="value">{booking.guestName}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Check-in:</span>
                      <span className="value">{formatDate(booking.startDate)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Check-out:</span>
                      <span className="value">{formatDate(booking.endDate)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Total:</span>
                      <span className="value price">${booking.totalPrice}</span>
                    </div>
                  </div>
                  
                  <div className="booking-actions">
                    <button className="btn btn-secondary">View Details</button>
                    <button className="btn btn-secondary">Contact Host</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingsPage; 