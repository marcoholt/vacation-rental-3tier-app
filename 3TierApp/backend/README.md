# Vacation Rental Backend API

Express.js backend API for the Vacation Rental Booking Site.

## Features

- **Properties API**: Get all properties and property details
- **Bookings API**: Create and retrieve bookings
- **CORS Enabled**: Configured for frontend communication
- **Health Check**: Server status endpoint
- **Environment Configuration**: Flexible port and URL settings

## API Endpoints

### Properties
- `GET /properties` - Get all properties
- `GET /properties/:id` - Get property by ID

### Bookings
- `POST /bookings` - Create a new booking
- `GET /bookings/:userId` - Get user bookings

### Health
- `GET /health` - Server health check

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment configuration:**
   ```bash
   cp env.example .env
   ```
   
   Update `.env` with your settings:
   ```
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

## Development

- **Port**: 5000 (configurable via PORT env var)
- **Hot Reload**: Uses nodemon for development
- **CORS**: Configured for frontend communication
- **Data**: In-memory storage (ready for database integration)

## Next Steps

- [ ] Add database integration (PostgreSQL/MySQL)
- [ ] Implement user authentication
- [ ] Add input validation middleware
- [ ] Set up testing framework
- [ ] Add logging and monitoring 