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

test('wishlist rejects unknown books and removes duplicates', async (t) => {
  const call = await startApi(t);
  const { token } = await register(call);
  assert.equal((await call('/wishlist', { method: 'PUT', token, body: { items: ['missing'] } })).status, 400);
  const { body } = await call('/wishlist', { method: 'PUT', token, body: { items: ['dune', 'dune'] } });
  assert.deepEqual(body.items, ['dune']);
});
