import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';
import './HomePage.css';

const HomePage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const data = await apiService.getProperties();
        setProperties(data);
      } catch (err) {
        setError('Failed to load properties');
        console.error('Error fetching properties:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading properties...</div>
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
      <div className="homepage-header">
        <h1>Find Your Perfect Getaway</h1>
        <p>Discover amazing vacation rentals around the world</p>
      </div>

      <div className="properties-grid">
        {properties.map((property) => (
          <Link 
            to={`/property/${property.id}`} 
            key={property.id} 
            className="property-card"
          >
            <div className="property-image">
              <img src={property.image} alt={property.name} />
            </div>
            <div className="property-info">
              <h3>{property.name}</h3>
              <p className="property-location">{property.location}</p>
              <p className="property-price">
                <span className="price-amount">${property.price}</span> per night
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage; 