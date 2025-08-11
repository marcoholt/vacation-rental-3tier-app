import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './components/HomePage';
import PropertyDetail from './components/PropertyDetail';
import BookingConfirmation from './components/BookingConfirmation';
import BookingsPage from './components/BookingsPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="container">
            <Link to="/" className="nav-logo">
              🏠 Vacation Rentals
            </Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/bookings" className="nav-link">My Bookings</Link>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            <Route path="/booking-confirmation" element={<BookingConfirmation />} />
            <Route path="/bookings" element={<BookingsPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <div className="container">
            <p>&copy; 2024 Vacation Rentals. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App; 