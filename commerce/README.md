# Commerce Backend — TRIPLE COMMERCE INTEGRATION 50.0
Meta Muse (command) -> Atlas Prime backend -> Printify API. Claude = intelligence engine (bridge Project; API only with owner-approved key). GitHub = version control/deployment.

- `profit.js` — product underwriter (30%+ contribution target, PURSUE/HOLD/REJECT).
- `printify-client.js` — read-only Printify client. Token from server-side `PRINTIFY_API_TOKEN` env / GitHub Actions secret only. Never commit secrets, never frontend.
- Writes (publish, orders) require owner approval and go through the Muse Printify connector, not this client.
- Storefront: Fourthwall Free (owned storefront Model A + social content), $0 until Chester pays.
