import assert from 'node:assert/strict';
import test from 'node:test';

test('production refuses to run without JWT_SECRET', async () => {
  const { getJwtSecret } = await import('../src/config/secret.js');
  delete process.env.JWT_SECRET;
  process.env.NODE_ENV = 'production';
  assert.throws(() => getJwtSecret(), /JWT_SECRET/);
});
