import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';
import './PropertyDetail.css';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    startDate: '',
    endDate: '',
    guestName: '',
    guests: 1
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const data = await apiService.getProperty(id);
        if (data) {
          setProperty(data);
        } else {
          setError('Property not found');
        }
      } catch (err) {
        setError('Failed to load property details');
        console.error('Error fetching property:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!bookingForm.startDate || !bookingForm.endDate || !bookingForm.guestName) {
      alert('Please fill in all required fields');
      return;
    }

    if (new Date(bookingForm.startDate) >= new Date(bookingForm.endDate)) {
      alert('End date must be after start date');
      return;
    }

    setSubmitting(true);
    try {
      const bookingData = {
        propertyId: property.id,
        propertyName: property.name,
        startDate: bookingForm.startDate,
        endDate: bookingForm.endDate,
        guestName: bookingForm.guestName,
        guests: parseInt(bookingForm.guests),
        pricePerNight: property.price
      };

      const booking = await apiService.createBooking(bookingData);
      
      // Navigate to confirmation page with booking data
      navigate('/booking-confirmation', { 
        state: { booking, property } 
      });
    } catch (err) {
      alert('Failed to create booking. Please try again.');
      console.error('Error creating booking:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading property details...</div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container">
        <div className="error">{error || 'Property not found'}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="property-detail">
        <div className="property-images">
          <img src={property.image} alt={property.name} className="main-image" />
        </div>

        <div className="property-content">
          <div className="property-header">
            <h1>{property.name}</h1>
            <p className="location">{property.location}</p>
            <div className="property-meta">
              <span>{property.bedrooms} bedroom{property.bedrooms !== 1 ? 's' : ''}</span>
              <span>{property.bathrooms} bathroom{property.bathrooms !== 1 ? 's' : ''}</span>
              <span>Up to {property.maxGuests} guests</span>
            </div>
          </div>

          <div className="property-description">
            <h2>About this place</h2>
            <p>{property.description}</p>
          </div>

          <div className="property-amenities">
            <h2>What this place offers</h2>
            <div className="amenities-grid">
              {property.amenities.map((amenity, index) => (
                <div key={index} className="amenity-item">
                  <span>✓</span> {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="booking-sidebar">
          <div className="booking-card">
            <div className="price-section">
              <span className="price">${property.price}</span>
              <span className="price-unit">per night</span>
            </div>

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="startDate">Check-in</label>
                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    value={bookingForm.startDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="endDate">Check-out</label>
                  <input
                    type="date"
                    id="endDate"
                    name="endDate"
                    value={bookingForm.endDate}
                    onChange={handleInputChange}
                    min={bookingForm.startDate || new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="guestName">Guest Name</label>
                <input
                  type="text"
                  id="guestName"
                  name="guestName"
                  value={bookingForm.guestName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="guests">Number of Guests</label>
                <select
                  id="guests"
                  name="guests"
                  value={bookingForm.guests}
                  onChange={handleInputChange}
                >
                  {[...Array(property.maxGuests)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} guest{i !== 0 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <button 
                type="submit" 
                className="btn btn-book"
                disabled={submitting}
              >
                {submitting ? 'Booking...' : 'Book Now'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail; 