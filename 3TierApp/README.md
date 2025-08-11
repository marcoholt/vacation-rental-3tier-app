# Vacation Rental Booking Site

A modern React frontend for a vacation rental booking platform, inspired by Airbnb. This application provides a complete booking experience with property listings, detailed views, booking functionality, and user booking management.

## Features

- **Homepage**: Browse vacation properties with images, locations, and pricing
- **Property Detail Page**: View detailed property information with booking form
- **Booking Confirmation**: Confirmation page with booking summary
- **Bookings Management**: View and manage user bookings
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Clean, Airbnb-inspired design
- **API Integration**: Ready for backend integration with fallback mock data

## Tech Stack

- **React 18**: Modern React with hooks
- **React Router DOM**: Client-side routing
- **Axios**: HTTP client for API calls
- **CSS3**: Custom styling with responsive design

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vacation-rental-app
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp env.example .env
```

4. Update the `.env` file with your API base URL:
```
REACT_APP_API_URL=http://localhost:3000
```

### Development

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`.

### Building for Production

Build the application:
```bash
npm run build
```

### Testing

Run tests:
```bash
npm test
```

## API Endpoints

The application is designed to work with the following API endpoints:

- `GET /properties` - Get all properties
- `GET /properties/:id` - Get property by ID
- `POST /bookings` - Create a new booking
- `GET /bookings/:userId` - Get user bookings

### Mock Data

When the backend is not available, the application uses mock data for development and demonstration purposes.

## Manual Deployment

This application is designed for manual deployment practice. You can deploy it using various methods:

### Static Hosting (Netlify, Vercel, GitHub Pages)
1. Build the application: `npm run build`
2. Upload the `build` folder to your hosting provider

### Traditional Web Server (Apache, Nginx)
1. Build the application: `npm run build`
2. Copy the `build` folder to your web server's document root
3. Configure your web server to serve the static files

### Cloud Platforms (AWS S3, Google Cloud Storage)
1. Build the application: `npm run build`
2. Upload the contents of the `build` folder to your cloud storage bucket
3. Configure static website hosting

### CI/CD Pipeline Practice
You can set up various CI/CD pipelines:
- GitHub Actions
- GitLab CI
- Jenkins
- Azure DevOps
- AWS CodePipeline

## Project Structure

```
src/
├── components/          # React components
│   ├── HomePage.js     # Property listing page
│   ├── PropertyDetail.js # Property detail and booking
│   ├── BookingConfirmation.js # Booking confirmation
│   ├── BookingsPage.js # User bookings management
│   └── *.css          # Component-specific styles
├── services/
│   └── api.js         # API service with mock data
├── App.js             # Main application component
├── App.css            # Application styles
├── index.js           # Application entry point
└── index.css          # Global styles
```

## Features in Detail

### Homepage
- Responsive grid layout of properties
- Property cards with images, names, locations, and prices
- Click to view property details

### Property Detail Page
- Full property information display
- Image gallery (single image in current version)
- Amenities list
- Booking form with date selection and guest count
- Real-time form validation

### Booking Confirmation
- Booking summary with all details
- Next steps information
- Navigation to other pages

### Bookings Page
- List of user bookings
- Booking status indicators
- Booking details and actions

## Customization

### Styling
The application uses custom CSS with Airbnb-inspired design. Main color scheme:
- Primary: `#ff385c` (Airbnb red)
- Secondary: `#00a699` (Airbnb teal)
- Text: `#222222`
- Background: `#f7f7f7`

### Adding New Properties
Edit the `mockProperties` array in `src/services/api.js` to add new properties.

### API Integration
Replace the mock data calls in `src/services/api.js` with actual API endpoints.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository. 