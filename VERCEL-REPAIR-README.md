# Roblox Plus — Vercel repair

## Deploy
1. Upload the contents of `roblox-plus-layout-v13` to the GitHub repository root (or set this folder as the Vercel Root Directory).
2. Redeploy in Vercel.
3. Open `/api/health` on the deployed domain. It should return JSON with `ok: true`.
4. Test user lookup from the site's Roblox Plus page.

## Important
- `/api/user` performs a public Roblox username lookup.
- `/api/avatar/:userId` proxies a public Roblox avatar image.
- `/api/send-robux` is intentionally disabled. The previous endpoint only returned a fake success response; it did not transfer real Robux. Do not enter Roblox passwords, cookies, or `.ROBLOSECURITY` tokens into this demo.
- The displayed balance is local demo data, not a live Roblox account balance.


## UI error-message patch
- API error responses are normalized whether they arrive as strings or nested objects.
- Search and transfer-demo error areas now show readable messages instead of `[object Object]`.
- Non-JSON API responses are handled with a safe fallback message.
