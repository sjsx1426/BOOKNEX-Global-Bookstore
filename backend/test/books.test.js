import assert from 'node:assert/strict';
import test from 'node:test';
import { startApi } from './helpers.js';

test('repeated query parameters do not crash the catalogue', async (t) => {
  const call = await startApi(t);
  assert.equal((await call('/books?search=a&search=b')).status, 200);
});
