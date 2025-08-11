import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock data for development (when backend is not available)
const mockProperties = [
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

const mockBookings = [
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

export const apiService = {
  // Get all properties
  async getProperties() {
    try {
      const response = await api.get('/properties');
      return response.data;
    } catch (error) {
      console.log('Using mock data for properties');
      return mockProperties;
    }
  },

  // Get property by ID
  async getProperty(id) {
    try {
      const response = await api.get(`/properties/${id}`);
      return response.data;
    } catch (error) {
      console.log('Using mock data for property');
      return mockProperties.find(property => property.id === parseInt(id));
    }
  },

  // Create a booking
  async createBooking(bookingData) {
    try {
      const response = await api.post('/bookings', bookingData);
      return response.data;
    } catch (error) {
      console.log('Using mock booking creation');
      // Simulate API response
      const newBooking = {
        id: Date.now(),
        ...bookingData,
        status: 'confirmed',
        totalPrice: bookingData.pricePerNight * 
          (new Date(bookingData.endDate) - new Date(bookingData.startDate)) / (1000 * 60 * 60 * 24)
      };
      return newBooking;
    }
  },

  // Get bookings for a user
  async getUserBookings(userId) {
    try {
      const response = await api.get(`/bookings/${userId}`);
      return response.data;
    } catch (error) {
      console.log('Using mock data for bookings');
      return mockBookings;
    }
  }
};

export default apiService; 