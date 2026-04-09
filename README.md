# ChainTrack Platform

A calm, clear crypto analytics platform that lets you track pairs, view historical data, and monitor markets without the noise.

## Overview

ChainTrack is built iteratively with the following stages:

- **Iteration 1**: Frontend with local mock data (this branch)
- **Iteration 2**: Backend API + Background data collectors
- **Iteration 2.5**: Firebase Auth integration
- **Iteration 3**: GCP Deployment (optional)

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, TypeScript, Highcharts
- **Backend**: Python, FastAPI, Uvicorn, Poetry
- **Database**: MongoDB
- **Auth**: Firebase Authentication
- **External API**: CoinGecko

## Quick Start (Iteration 1)

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

```bash
# Install frontend dependencies
cd frontend
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

## Project Structure

```
ChainTrack-platform/
├── frontend/                 # React/Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── mocks/           # Local mock data (Iteration 1 only)
│   │   ├── pages/           # Route pages
│   │   ├── types/           # TypeScript type definitions
│   │   └── App.tsx
│   └── package.json
├── backend/                  # FastAPI backend (Iteration 2+)
├── workers/                  # Background processes (Iteration 2+)
├── scripts/                  # Development scripts (Iteration 2+)
└── README.md
```

## Iteration Deliverables

### Iteration 1 — Frontend with Local Mocks ✅
- [x] React/Vite/Tailwind app scaffold
- [x] Pair selector component
- [x] Date range picker
- [x] Metrics cards
- [x] Highcharts: price (line) and volume (area)
- [x] Local mock module for analytics data
- [x] Loading/empty/error states

### Iteration 2 — Backend + Background Processes
- FastAPI project with OpenAPI docs
- Core API endpoints for pairs and analytics
- MongoDB collections with indexes
- Background collector (5-minute intervals)
- Backfill and seed scripts

### Iteration 2.5 — Auth + Integration
- Firebase Auth (Google + Email/Password)
- JWT verification middleware
- FE connected to BE (mocks removed)
- Pair management UI

### Iteration 3 — GCP Deployment (Optional)
- Cloud Run deployment
- Cloud Scheduler for background jobs
- Secret Manager integration

## Environment Variables

Create a `.env` file in the respective directories:

### Frontend (Iteration 2.5+)
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_BASE_URL=http://localhost:8000
```

### Backend (Iteration 2+)
```env
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=chaintrack
COINGECKO_API_BASE=https://api.coingecko.com/api/v3
FIREBASE_PROJECT_ID=your_project_id
```

## Development Workflow

### Branch Strategy
- `main` - Production-ready code
- `feat/fe-mocks` - Frontend with mocks
- `feat/be-core-api` - Backend core API
- `feat/be-bg-processes` - Background workers
- `feat/dev-scripts` - Development scripts
- `feat/fe-auth` - Frontend auth
- `feat/fe-integration` - FE-BE integration
- `feat/infra-gcp` - GCP deployment

### Running Locally

```bash
# Frontend
cd frontend && npm run dev

# Backend (Iteration 2+)
cd backend && poetry run uvicorn app.main:app --reload

# Background Worker (Iteration 2+)
cd workers && poetry run python collector.py
```

## API Documentation

Once the backend is running, OpenAPI docs are available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## External API

This project uses the [CoinGecko API](https://www.coingecko.com/en/api/documentation) for market data.

### Rate Limits
The free tier has rate limits. The implementation includes retry/backoff logic to handle this gracefully.

## License

MIT
