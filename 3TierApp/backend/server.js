const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Sample data (in-memory for now, will be replaced with database)
let properties = [
  {
    id: 1,
    name: "Cozy Beach House",
    location: "Malibu, CA",
    price: 250,
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&h=300&fit=crop",
    description: "Beautiful beachfront property with stunning ocean views. Perfect for a relaxing getaway.",
    amenities: ["Ocean View", "Private Beach", "Kitchen", "WiFi", "Parking"],
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6
  },
  {
    id: 2,
    name: "Mountain Cabin Retreat",
    location: "Aspen, CO",
    price: 180,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
    description: "Rustic mountain cabin with modern amenities. Enjoy the peace and quiet of the mountains.",
    amenities: ["Mountain View", "Fireplace", "Hot Tub", "Kitchen", "WiFi"],
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4
  },
  {
    id: 3,
    name: "Downtown Luxury Loft",
    location: "New York, NY",
    price: 350,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    description: "Modern luxury loft in the heart of Manhattan. Perfect for business or pleasure.",
    amenities: ["City View", "Gym", "Doorman", "Kitchen", "WiFi", "Parking"],
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2
  },
  {
    id: 4,
    name: "Desert Oasis Villa",
    location: "Palm Springs, CA",
    price: 220,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop",
    description: "Stunning desert villa with pool and mountain views. Perfect for a peaceful retreat.",
    amenities: ["Pool", "Mountain View", "Outdoor Kitchen", "WiFi", "Parking"],
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 8
  },
  {
    id: 5,
    name: "Lakeside Cottage",
    location: "Lake Tahoe, CA",
    price: 200,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop",
    description: "Charming cottage right on the lake. Enjoy water activities and beautiful sunsets.",
    amenities: ["Lake View", "Boat Dock", "Fireplace", "Kitchen", "WiFi"],
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4
  },
  {
    id: 6,
    name: "Tropical Paradise Villa",
    location: "Maui, HI",
    price: 400,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop",
    description: "Luxurious villa with private beach access. Experience the ultimate tropical getaway.",
    amenities: ["Ocean View", "Private Beach", "Infinity Pool", "Kitchen", "WiFi"],
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6
  }
];

let bookings = [
  {
    id: 1,
    propertyId: 1,
    propertyName: "Cozy Beach House",
    guestName: "John Doe",
    startDate: "2024-06-15",
    endDate: "2024-06-20",
    totalPrice: 1250,
    status: "confirmed"
  },
  {
    id: 2,
    propertyId: 3,
    propertyName: "Downtown Luxury Loft",
    guestName: "John Doe",
    startDate: "2024-07-10",
    endDate: "2024-07-12",
    totalPrice: 700,
    status: "confirmed"
  }
];

// Routes

// GET /properties - Get all properties
app.get('/properties', (req, res) => {
  try {
    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch properties' });
  }
});

// GET /properties/:id - Get property by ID
app.get('/properties/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const property = properties.find(p => p.id === id);
    
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }
    
    res.json(property);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch property' });
  }
});

// POST /bookings - Create a new booking
app.post('/bookings', (req, res) => {
  try {
    const { propertyId, propertyName, startDate, endDate, guestName, guests, pricePerNight } = req.body;
    
    // Validation
    if (!propertyId || !propertyName || !startDate || !endDate || !guestName || !guests || !pricePerNight) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Calculate total price
    const start = new Date(startDate);
    const end = new Date(endDate);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice = pricePerNight * nights;
    
    // Create new booking
    const newBooking = {
      id: Date.now(),
      propertyId,
      propertyName,
      startDate,
      endDate,
      guestName,
      guests: parseInt(guests),
      totalPrice,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    
    bookings.push(newBooking);
    
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// GET /bookings/:userId - Get user bookings
app.get('/bookings/:userId', (req, res) => {
  try {
    // For now, return all bookings (in a real app, you'd filter by user)
    // You can implement user authentication later
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  console.log(`📱 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}`);
  console.log(`✅ Health check: http://localhost:${PORT}/health`);
});

module.exports = app; 