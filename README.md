# Doctor Directory (SmartCare)

A focused MERN doctor directory and appointment booking assessment project.

## Structure
- `client/`: React + Vite + Tailwind CSS frontend
- `server/`: Express REST API + MongoDB/Mongoose backend

## Prerequisites
Node.js 20+, npm, and a MongoDB Atlas/local MongoDB database.

## Setup
1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Copy `client/.env.example` to `client/.env`.
3. In one terminal:
   ```bash
   cd server
   npm install
   npm run dev
   ```
4. In another terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```

Frontend: http://localhost:5173  
Backend health: http://localhost:5000/api/health

## Seed admin
Create a user through the registration page, then update that user's `role` to `admin` in MongoDB for the assessment demo. Do not expose public admin registration.

## Important implementation notes
- Authentication uses JWT in an HTTP-only cookie.
- Doctor profiles require admin approval before appearing in public search.
- Appointment creation checks doctor approval and prevents an existing appointment from taking the same doctor/date/time slot.
- This starter uses fixed 30-minute slots and a simple weekly availability model. Extend validation for clinic holidays and timezone rules before production.
- No Socket.IO is used. The application uses ordinary REST requests.
- Do not use real patient medical information in demos.
