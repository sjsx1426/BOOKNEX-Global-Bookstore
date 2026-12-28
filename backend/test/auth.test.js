import assert from 'node:assert/strict';
import test from 'node:test';
import { startApi, register } from './helpers.js';

test('registering with the admin address does not grant admin rights', async (t) => {
  const call = await startApi(t);
  const { user } = await register(call, 'admin@booknex.com');
  assert.equal(user.role, 'CUSTOMER');
});
