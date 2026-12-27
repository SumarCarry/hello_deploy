const test = require('node:test');
const assert = require('node:assert');
const app = require('../app');

test('health check says ok', async (t) => {
  await new Promise((done) => app.listen(0, done));
  t.after(() => app.close());
  const { port } = app.address();
  const res = await fetch(`http://127.0.0.1:${port}/health`);
  assert.equal(await res.text(), 'ok');
});