import assert from 'node:assert/strict';
import test from 'node:test';
import { startApi } from './helpers.js';

test('unknown routes return 404 instead of 401', async (t) => {
  const call = await startApi(t);
  assert.equal((await call('/does-not-exist')).status, 404);
  assert.equal((await call('/cart')).status, 401);
});
