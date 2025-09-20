# FleetLink - Logistics Vehicle Management System

A full-stack web application for managing fleet vehicles and booking logistics services. Built with modern technologies and clean architecture.

## 🚀 Features

- **Vehicle Management**: Add and manage fleet vehicles with capacity and specifications
- **Smart Booking System**: Search and book available vehicles based on capacity and time slots
- **Real-time Availability**: Check vehicle availability with conflict detection
- **Responsive UI**: Modern, clean interface with dark theme and blue accents
- **RESTful API**: Well-structured backend with proper error handling

## 🛠️ Tech Stack

### Backend
- **Node.js** with **Express.js** - Server framework
- **TypeScript** - Type safety and better development experience
- **MongoDB** with **Mongoose** - Database and ODM
- **Jest** - Testing framework
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

### Frontend
- **React 18** with **TypeScript** - Modern UI library
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Custom styling with modern features

## 📁 Project Structure

```
fleetlink/
├── backend/
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   │   ├── Vehicle.ts   # Vehicle model
│   │   │   └── Booking.ts   # Booking model
│   │   ├── routes/          # API routes
│   │   │   ├── vehicles.ts  # Vehicle endpoints
│   │   │   └── bookings.ts  # Booking endpoints
│   │   ├── utils/           # Utility functions
│   │   │   └── time.ts      # Time calculation helpers
│   │   ├── app.ts           # Express app configuration
│   │   ├── server.ts        # Server entry point
│   │   └── db.ts            # Database connection
│   ├── tests/               # Test files
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── pages/           # Page components
│   │   │   ├── HomePage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── SearchBookPage.tsx
│   │   │   └── AddVehiclePage.tsx
│   │   ├── main.tsx         # App entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml       # Docker orchestration
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **MongoDB** (local installation or Docker)
- **npm** or **yarn**

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fleetlink
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Copy environment file
   cp env.example .env
   
   # Start MongoDB (if not using Docker)
   # mongod
   
   # Start backend server
   npm run dev
   ```
   Backend will run on `http://localhost:4000`

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   
   # Copy environment file
   cp env.example .env
   
   # Start frontend server
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

### Using Docker (Alternative)

```bash
# Start all services with Docker Compose
docker-compose up -d

# Access:
# Frontend: http://localhost:5173
# Backend: http://localhost:4000
# MongoDB: localhost:27017
```

## 📚 API Documentation

### Base URL
```
http://localhost:4000/api
```

### Endpoints

#### Vehicles
- **POST** `/vehicles` - Create a new vehicle
  ```json
  {
    "name": "Truck-001",
    "capacityKg": 5000,
    "tyres": 6
  }
  ```

- **GET** `/vehicles/available` - Get available vehicles
  ```
  Query Parameters:
  - capacityRequired: number (required)
  - fromPincode: string (required)
  - toPincode: string (required)
  - startTime: ISO string (required)
  ```

#### Bookings
- **POST** `/bookings` - Create a new booking
  ```json
  {
    "vehicleId": "vehicle_id",
    "customerId": "customer_123",
    "fromPincode": "110001",
    "toPincode": "400001",
    "startTime": "2024-01-15T10:00:00.000Z"
  }
  ```

## 🎨 UI Features

### Design System
- **Color Scheme**: Dark blue theme with white text
- **Active States**: Blue gradient for selected items
- **Input Areas**: Clean white backgrounds
- **Responsive**: Mobile-friendly design
- **Accessibility**: Proper contrast ratios

### Pages
1. **Home Page**: Landing page with navigation
2. **Dashboard**: Overview of fleet statistics
3. **Search & Book**: Vehicle search and booking interface
4. **Add Vehicle**: Form to add new vehicles to fleet

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests (if configured)
cd frontend
npm test
```

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev          # Start with nodemon
npm run build        # Build TypeScript
npm start           # Start production build
```

### Frontend Development
```bash
cd frontend
npm run dev         # Start Vite dev server
npm run build       # Build for production
npm run preview     # Preview production build
```

## 📦 Production Deployment

### Environment Variables

**Backend (.env)**
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/fleetlink
NODE_ENV=production
```

**Frontend (.env)**
```
VITE_API_BASE=http://localhost:4000
```

### Build Commands
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
# Serve dist/ folder with any static server
```

## 🏗️ Architecture Decisions

### Backend
- **Express.js**: Chosen for simplicity and flexibility
- **MongoDB**: Document-based storage for flexible vehicle/booking schemas
- **TypeScript**: Type safety and better developer experience
- **Mongoose**: ODM for MongoDB with schema validation

### Frontend
- **React**: Component-based architecture for maintainability
- **Vite**: Fast development and build tooling
- **React Router**: Client-side routing for SPA experience
- **CSS Modules**: Scoped styling without additional dependencies

### Database Design
- **Vehicles Collection**: Store vehicle specifications and metadata
- **Bookings Collection**: Track booking history with time conflicts
- **Indexes**: Optimized queries for availability checks

## 🚀 Future Enhancements

- [ ] User authentication and authorization
- [ ] Real-time notifications
- [ ] Advanced search filters
- [ ] Payment integration
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] API rate limiting
- [ ] Comprehensive test coverage

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

**Prabhath Sheethal**
- Portfolio: [Your Portfolio URL]
- LinkedIn: [Your LinkedIn URL]
- Email: [Your Email]

---

*Built with ❤️ for modern logistics management*