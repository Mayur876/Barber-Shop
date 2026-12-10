# Barber Shop — Full Stack Starter

## Requirements
- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection string

## 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Edit `backend/.env` and set `MONGO_URI`.

## 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm start
```
React runs at http://localhost:3000 and the API at http://localhost:5000.

## Included
- React home page, services, appointment form
- Express API to create and list appointments
- MongoDB model and basic validation

This is a starter project. Authentication, payment, admin authorization, and production deployment are not included yet.
