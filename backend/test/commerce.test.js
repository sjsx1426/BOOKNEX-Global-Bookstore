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

const address = { name: 'Test Reader', line1: '1 Road', city: 'Town', postalCode: '12345', country: 'US' };
const payment = { method: 'UPI', provider: 'UPI', upiId: 'name@bank' };
const order = (call, token, changes = {}) => call('/orders', {
  method: 'POST', token, body: { items: [{ slug: 'dune', quantity: 1 }], address, payment, ...changes },
});

test('empty orders are rejected', async (t) => {
  const call = await startApi(t);
  const { token } = await register(call);
  assert.equal((await order(call, token, { items: [] })).status, 400);
});

test('orders reject out-of-range quantities', async (t) => {
  const call = await startApi(t);
  const { token } = await register(call);
  for (const quantity of [0, 1.5, 11]) {
    assert.equal((await order(call, token, { items: [{ slug: 'dune', quantity }] })).status, 400);
  }
});

test('orders need a complete shipping address', async (t) => {
  const call = await startApi(t);
  const { token } = await register(call);
  assert.equal((await order(call, token, { address: { ...address, city: '  ' } })).status, 400);
  assert.equal((await order(call, token, { address: 'somewhere' })).status, 400);
});

test('orders require the UPI payment method', async (t) => {
  const call = await startApi(t);
  const { token } = await register(call);
  assert.equal((await order(call, token, { payment: undefined })).status, 400);
  assert.equal((await order(call, token)).status, 201);
});

test('order ids are unique', async (t) => {
  const call = await startApi(t);
  const { token } = await register(call);
  const results = await Promise.all([1, 2, 3, 4, 5].map(() => order(call, token)));
  assert.equal(new Set(results.map((result) => result.body.id)).size, 5);
});

test('admin dashboard counts orders from every customer', async (t) => {
  const { ensureAdmin } = await import('../src/store.js');
  ensureAdmin({ email: 'boss@example.com', password: 'a-long-password' });
  const call = await startApi(t);
  const admin = await call('/auth/admin/login', { method: 'POST', body: { email: 'boss@example.com', password: 'a-long-password' } });
  const before = (await call('/admin/dashboard', { token: admin.body.token })).body;
  const { token } = await register(call, 'another@example.com');
  await order(call, token);
  const after = (await call('/admin/dashboard', { token: admin.body.token })).body;
  assert.equal(after.orders, before.orders + 1);
  assert.equal(after.customers, before.customers + 1);
});
