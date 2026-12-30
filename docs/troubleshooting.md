# Troubleshooting

- Port 5173 busy: Vite uses a strict port, so stop the other process.
- Server unreachable message: check that the API is running on port 4000.
- CORS error: add the frontend origin to `FRONTEND_URL`.
- Signed out after a restart: data is in memory, so register again.
