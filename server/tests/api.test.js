// These cover validation and errors, which are rejected before any database call.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

let server, base;
before(() => {
  server = app.listen(0);
  base = `http://localhost:${server.address().port}/api`;
});
after(() => server.close());

const post = (body) =>
  fetch(`${base}/applications`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });

test('health check', async () => {
  assert.equal((await fetch(`${base}/health`)).status, 200);
});
test('rejects missing company and role', async () => {
  const res = await post('{}');
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /Company is required/);
});
test('rejects unknown status', async () => {
  const res = await post(JSON.stringify({ company: 'A', role: 'B', status: 'Maybe' }));
  assert.equal(res.status, 400);
});
test('rejects company names longer than 80 characters', async () => {
  const res = await post(JSON.stringify({ company: 'A'.repeat(81), role: 'B' }));
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /company.*longer/i);
});
test('rejects bad JSON', async () => {
  assert.equal((await post('{oops')).status, 400);
});
test('rejects invalid id', async () => {
  assert.equal((await fetch(`${base}/applications/123`, { method: 'DELETE' })).status, 400);
});
test('unknown route is 404', async () => {
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
