# BOOKNEX

A premium international bookstore foundation with an independently runnable
React frontend and Express API.

## Requirements

- Node.js 20.19+ (Node.js 24 LTS recommended)
- npm
- MySQL 8.0+ for future database-backed features

## Start the frontend

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Vite serves the app at `http://localhost:5173`.

## Start the backend

```powershell
cd backend
npm.cmd install
Copy-Item .env.example .env
npm.cmd run dev
```

The API listens at `http://localhost:4000`. Its health endpoint is
`GET /api/v1/health`. Database-backed routes are intentionally not implemented
in this foundation.

## Database

Set `DATABASE_URL` in `backend/.env` to a MySQL connection string, then use
`npm.cmd run db:validate` to validate the Prisma schema or `npm.cmd run db:generate` to
generate the Prisma client. No database connection is required to start the API.

## Project layout

- `frontend/` — Vite, React, Tailwind CSS, React Router, and Framer Motion.
- `backend/` — Express API, security middleware, environment configuration,
  and the Prisma/MySQL data model.
