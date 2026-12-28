import assert from 'node:assert/strict';
import test from 'node:test';
import { startApi, register } from './helpers.js';

test('registering with the admin address does not grant admin rights', async (t) => {
  const call = await startApi(t);
  const { user } = await register(call, 'admin@booknex.com');
  assert.equal(user.role, 'CUSTOMER');
});

test('an administrator can be seeded from configuration', async (t) => {
  const { ensureAdmin } = await import('../src/store.js');
  ensureAdmin({ email: 'boss@example.com', password: 'a-long-password' });
  const call = await startApi(t);
  const { status, body } = await call('/auth/admin/login', {
    method: 'POST', body: { email: 'boss@example.com', password: 'a-long-password' },
  });
  assert.equal(status, 200);
  assert.equal(body.user.role, 'ADMIN');
});

test('user ids are not predictable after a restart', async (t) => {
  const call = await startApi(t);
  const { user } = await register(call, 'ids@example.com');
  assert.match(user.id, /^USR-[0-9a-f-]{36}$/);
});

test('registration rejects non-text fields', async (t) => {
  const call = await startApi(t);
  const { status } = await call('/auth/register', {
    method: 'POST', body: { email: 42, password: 'password123', firstName: 'A', lastName: 'B' },
  });
  assert.equal(status, 400);
});

test('login endpoints answer 400 when the body is missing', async (t) => {
  const call = await startApi(t);
  assert.equal((await call('/auth/login', { method: 'POST' })).status, 400);
  assert.equal((await call('/auth/admin/login', { method: 'POST' })).status, 400);
});
