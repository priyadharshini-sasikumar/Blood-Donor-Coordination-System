# BloodConnect – Blood Donor Management System

This project uses React + Vite, Node.js + Express and MongoDB. Python/Scikit-learn donor matching can be integrated as a later service.

## Current features

### Donor dashboard
- View and update mobile number, blood group, age and city.
- Save GPS coordinates after explicitly granting browser location permission.
- Upload PDF/JPG/PNG medical reports (up to 5 MB); uploaded reports are stored on the server and marked pending verification.
- View donation history and blood-unit lifecycle records when those records have been registered by the blood bank.

### Hospital dashboard
- Submit a blood request with blood group, units, urgency, city and optional note.
- View and refresh submitted request statuses.
- Capture hospital GPS location and search verified donors by distance and optional blood group.
- Browse verified donors by blood group.

### Authentication and security
- Donor/hospital registration and role-based login.
- bcrypt password hashing, JWT authentication, Helmet, CORS and API rate limiting.

## Important workflow notes
- Donor matching currently uses a distance-based GPS shortlist. KNN, Random Forest and Logistic Regression are not connected yet; they require a separately trained and validated Python/Scikit-learn service.
- Donors default to `isVerified: false`. An authorised verification/admin workflow is not included yet, so hospitals will only see donors after an administrator verifies them in the database. Do not treat a pending report as medical clearance.
- Donation history and QR/blood-unit lifecycle records are displayed when created by a future blood-bank workflow. This starter version does not invent donation or test results.
- Hospital request status is initially `Pending`; blood-bank staff workflow for changing it is a later module.
- Medical report files are stored under `server/uploads/medical-reports`. This local-storage setup is for development only. Before real patient data is used, add access-controlled file retrieval, encryption at rest, retention rules, audit logging, HTTPS and private object storage. Never expose this folder publicly.
- JWT is stored in browser localStorage for this learning starter. For production, prefer secure HttpOnly cookies and a reviewed security design.

## Requirements
- Node.js 20 or newer
- MongoDB Community Server running locally, or a MongoDB connection string

## Backend setup
Open a terminal in `server`:

```bash
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/blood_donor_db
JWT_SECRET=replace_with_a_random_secret_of_at_least_32_characters
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

## Frontend setup
Open a second terminal in `client`:

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## API routes
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/PUT /api/dashboard/profile`
- `POST/GET /api/dashboard/reports` (donor)
- `GET /api/dashboard/donations` (donor)
- `POST/GET /api/dashboard/requests` (hospital)
- `GET /api/dashboard/donors/nearby` (hospital)
- `GET /api/dashboard/donors/verified` (hospital)
