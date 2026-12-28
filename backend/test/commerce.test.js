import assert from 'node:assert/strict';
import test from 'node:test';
import { startApi, register } from './helpers.js';

test('cart rejects unknown books and bad quantities', async (t) => {
  const call = await startApi(t);
  const { token } = await register(call);
  for (const items of ['nope', [{ slug: 'missing', quantity: 1 }], [{ slug: 'dune', quantity: 99 }]]) {
    assert.equal((await call('/cart', { method: 'PUT', token, body: { items } })).status, 400);
  }
});
