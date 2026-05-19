# MERN Lead Management (Vite + React + TypeScript)

This repository contains a full-stack lead management app:
- Frontend: React + Vite + TypeScript (root folder)
- Backend: Express + TypeScript (server folder)

## Quickstart

1. Clone

   git clone https://github.com/SHARAF-006/Projects.git
   cd "MERN FULL STACK DEVELOPMENT PROJECT"

2. Install dependencies

   # Frontend
   npm install

   # Backend
   cd server
   npm install
   cd ..

3. Environment

Create a `.env` file in the `server` folder with at least:

```
MONGO_URI=<your MongoDB connection string>
JWT_SECRET=<your jwt secret>
PORT=5000
```

4. Run in development

# Start backend (hot reload)
cd server
npm run dev

# Start frontend
cd ..
npm run dev

Frontend: http://localhost:5173/
Backend: http://localhost:5000/

5. Build & run production

# Build frontend
npm run build

# Build backend
cd server
npm run build
npm start

## Notes
- Make sure MongoDB is reachable using `MONGO_URI`.
- The backend expects environment variables for JWT and DB.

## What I pushed
- Project files
- `.gitignore`
- `README.md`

If push fails due to authentication, provide a GitHub Personal Access Token with `repo` scope or run these commands locally with your credentials and I can guide you. 