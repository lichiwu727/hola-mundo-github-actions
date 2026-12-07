const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { server } = require("../app");

let base;
before(() => new Promise((ok) => server.listen(0, () => { base = `http://localhost:${server.address().port}`; ok(); })));
after(() => server.close());

test("GET / responde Hola Mundo", async () => {
  const res = await fetch(base + "/");
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /Hola Mundo/);
});

test("GET /health responde ok", async () => {
  const res = await fetch(base + "/health");
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: "ok" });
});

test("ruta inexistente responde 404", async () => {
  const res = await fetch(base + "/no-existe");
  assert.strictEqual(res.status, 404);
});
