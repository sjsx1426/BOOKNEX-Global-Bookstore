import app from '../src/app.js';

export async function startApi(t) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}/api/v1`;

  return async function call(path, { method = 'GET', body, raw, token, headers = {} } = {}) {
    const response = await fetch(`${base}${path}`, {
      method,
      headers: {
        ...(body !== undefined || raw !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      body: raw ?? (body === undefined ? undefined : JSON.stringify(body)),
    });
    return { status: response.status, headers: response.headers, body: await response.json() };
  };
}

let readers = 0;

export async function register(call, email = `reader${(readers += 1)}@example.com`) {
  const { body } = await call('/auth/register', {
    method: 'POST',
    body: { email, password: 'password123', firstName: 'Test', lastName: 'Reader' },
  });
  return body;
}
