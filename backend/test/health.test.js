import assert from 'node:assert/strict';
import test from 'node:test';
import { startApi } from './helpers.js';

test('health endpoint reports ok', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/health');
  assert.equal(status, 200);
  assert.equal(body.status, 'ok');
});
