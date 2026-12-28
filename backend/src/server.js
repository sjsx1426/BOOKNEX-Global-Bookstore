import 'dotenv/config';
import app from './app.js';
import { getEnv } from './config/env.js';
import { ensureAdmin } from './store.js';
import { getJwtSecret } from './config/secret.js';

const { port } = getEnv();
getJwtSecret();
ensureAdmin({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD });
const server = app.listen(port, () => {
  console.info(`BOOKNEX API listening on http://localhost:${port}`);
});

server.on('error', (error) => {
  console.error('BOOKNEX API failed to start:', error);
  process.exitCode = 1;
});

function shutDown(signal) {
  console.info(`${signal} received; closing BOOKNEX API.`);
  server.close((error) => {
    if (error) {
      console.error('BOOKNEX API failed to close cleanly:', error);
      process.exitCode = 1;
    }
  });
}

process.once('SIGINT', () => shutDown('SIGINT'));
process.once('SIGTERM', () => shutDown('SIGTERM'));
