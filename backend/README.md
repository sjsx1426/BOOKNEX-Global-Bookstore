# BOOKNEX API

The Express API is independently runnable from the React frontend.

## Development

```powershell
npm.cmd install
Copy-Item .env.example .env
npm.cmd run dev
```

The API listens on `http://localhost:4000` by default. The health endpoint is
`GET /api/v1/health`.

## Security

The foundation enables Helmet, CORS, JSON body limits, and API rate limiting.
Authentication, JWT issuance, password handling, and protected routes are
reserved for later implementation phases.

## Prisma

Set `DATABASE_URL` in `.env`, then validate or generate the Prisma client:

```powershell
npm.cmd run db:validate
npm.cmd run db:generate
npm.cmd run db:push
npm.cmd run db:seed
```
