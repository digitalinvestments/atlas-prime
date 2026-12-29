// Printify API client — TRIPLE COMMERCE INTEGRATION 50.0
// Token comes from server-side env PRINTIFY_API_TOKEN only. Never commit a token,
// never expose it in frontend code. Owner approval required before any write
// (create/publish product, create order) — this client is read-only by design.
const BASE = 'https://api.printify.com/v1';
export function createPrintifyClient(token = process.env.PRINTIFY_API_TOKEN, fetchImpl = fetch) {
  if (!token) throw new Error('PRINTIFY_API_TOKEN not set (server-side secret required)');
  const get = async path => {
    const res = await fetchImpl(`${BASE}${path}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error(`Printify ${path} failed: HTTP ${res.status}`);
    return res.json();
  };
  return {
    listShops: () => get('/shops.json'),
    listProducts: shopId => get(`/shops/${shopId}/products.json`),
    listOrders: shopId => get(`/shops/${shopId}/orders.json`),
    catalogBlueprints: () => get('/catalog/blueprints.json'),
  };
}
