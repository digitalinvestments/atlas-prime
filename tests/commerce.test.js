import test from 'node:test';
import assert from 'node:assert';
import { underwrite } from '../commerce/profit.js';
import { createPrintifyClient } from '../commerce/printify-client.js';

test('profit calculator: spec example clears 30%', () => {
  const r = underwrite({ price: 29.99, productCost: 8, shippingCost: 3, platformFeePct: 6, processingPct: 0, processingFixed: 1 });
  assert.ok(r.netProfit > 13 && r.marginPct >= 30 && r.verdict === 'PURSUE');
});
test('profit calculator rejects thin margins', () => {
  const r = underwrite({ price: 24.99, productCost: 23.36 });
  assert.strictEqual(r.verdict, 'REJECT');
});
test('printify client refuses to run without server-side token', () => {
  assert.throws(() => createPrintifyClient(''), /PRINTIFY_API_TOKEN/);
});
test('printify client sends bearer auth to shops endpoint', async () => {
  let seen;
  const fake = async (url, opts) => { seen = { url, auth: opts.headers.Authorization }; return { ok: true, json: async () => [{ id: 1 }] }; };
  const shops = await createPrintifyClient('test-token', fake).listShops();
  assert.strictEqual(shops[0].id, 1);
  assert.match(seen.url, /api\.printify\.com\/v1\/shops\.json/);
  assert.strictEqual(seen.auth, 'Bearer test-token');
});
