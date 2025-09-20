# FleetLink - Logistics Vehicle Booking System

## Stack
- Backend: Node.js, Express, MongoDB (Mongoose), Jest
- Frontend: React (Vite + TS)

## Local Setup

### Prerequisites
- Node 18+
- MongoDB running locally (or update MONGO_URI)

### Backend
```
cd backend
cp .env.example .env   # set MONGO_URI and PORT if needed
npm install
npm run dev            # starts server on http://localhost:4000
npm test               # run unit tests
```

### Frontend
```
cd frontend
npm install
npm run dev            # runs at http://localhost:5173
```

Set API base via `frontend/.env.local`:
```
VITE_API_BASE=http://localhost:4000
```

## API
- POST `/api/vehicles` { name, capacityKg, tyres }
- GET `/api/vehicles/available` query: capacityRequired, fromPincode, toPincode, startTime (ISO)
- POST `/api/bookings` { vehicleId, fromPincode, toPincode, startTime, customerId }

### Availability and Booking Logic
- Duration: `abs(int(to) - int(from)) % 24` hours (simplified placeholder)
- Overlap: considered conflicting if `startA < endB && endA > startB`
- Booking re-verifies conflict on POST to avoid race conditions

## Bonus (optional)
- Docker compose can be added to run backend, frontend, and MongoDB together.






