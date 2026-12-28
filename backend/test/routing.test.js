import assert from 'node:assert/strict';
import test from 'node:test';
import { startApi } from './helpers.js';

test('unknown routes return 404 instead of 401', async (t) => {
  const call = await startApi(t);
  assert.equal((await call('/does-not-exist')).status, 404);
  assert.equal((await call('/cart')).status, 401);
});

test('both local frontend origins are allowed', async (t) => {
  const call = await startApi(t);
  for (const origin of ['http://localhost:5173', 'http://127.0.0.1:5173']) {
    const { headers } = await call('/health', { headers: { Origin: origin } });
    assert.equal(headers.get('access-control-allow-origin'), origin);
  }
});

test('malformed JSON gets a clear message', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/auth/login', { method: 'POST', raw: '{bad' });
  assert.equal(status, 400);
  assert.equal(body.error, 'Request body must be valid JSON.');
});
