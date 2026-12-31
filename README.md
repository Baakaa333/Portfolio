# Prajwal Chaudhary — The Baakaa Chronicle (MERN Portfolio)

Full-stack **MERN** developer portfolio featuring a **broadsheet newspaper** front page and a hidden interactive terminal (`sudo su`).

## Stack
- **MongoDB** (Mongoose) — profile document & encrypted contact archive (falls back to in-memory seed if MongoDB is offline)
- **Express.js** — REST API, honeypot guard, CVE advisory generator
- **React + Vite** — newspaper editorial UI, PGP encryption, hidden terminal shell
- **Node.js** — runtime for `server/`

## Repository Layout
- `server/` — Node.js + Express + MongoDB backend (`http://localhost:5000`)
- `frontend/` — React + Vite frontend (`http://localhost:5173`, proxies `/api` to `:5000`)
- `backend/` — Original Python FastAPI backend (retained for reference)
- `docs/` — Architecture, terminal commands, API, and deployment guides

## Quick Start
```bash
# 1. Start the Express/MongoDB API
cd server
npm install
npm start

# 2. Start the React frontend (in another terminal)
cd frontend
npm install
npm run dev
```

Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` to connect to local MongoDB or MongoDB Atlas. Run `npm run seed` inside `server/` to upsert the profile document manually.
