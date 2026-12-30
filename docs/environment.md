# Environment variables

`backend/.env`: `PORT` (default 4000), `NODE_ENV`, `FRONTEND_URL` (comma-separated origins), `JWT_SECRET` (required in production), `ADMIN_EMAIL` and `ADMIN_PASSWORD` (optional, 12+ characters), `DATABASE_URL` (used by Prisma).

Frontend: `VITE_API_BASE_URL` (default `http://127.0.0.1:4000/api/v1`). Never commit `.env` files.
