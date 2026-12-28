export function getEnv() {
  return Object.freeze({
    nodeEnv: process.env.NODE_ENV || 'development',
    port: Number(process.env.PORT) || 4000,
    frontendUrl: process.env.FRONTEND_URL
      ? process.env.FRONTEND_URL.split(',').map((url) => url.trim())
      : ['http://127.0.0.1:5173', 'http://localhost:5173'],
  });
}
