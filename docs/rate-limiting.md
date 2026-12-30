# Rate limiting

All `/api` routes share a limit of 300 requests per 15 minutes per client. The limit is set in `backend/src/app.js`.
