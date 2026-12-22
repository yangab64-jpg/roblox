# Vercel deployment

1. Push the contents of this folder to the root of a GitHub repository.
2. Import that repository into Vercel.
3. Leave the Framework Preset as **Other** and the Root Directory as the repository root.
4. Deploy. The static page and `/api/*` serverless functions are hosted on Vercel.
5. Test `https://YOUR-DOMAIN.vercel.app/api/health`.

`/api/user` performs a public Roblox username lookup and returns `User not found` for unknown usernames.
`/api/avatar/:userId` fetches public avatar thumbnails.

This independent test site cannot transfer Robux. `/api/send-robux` returns HTTP 501 instead of a fabricated success. Do not collect Roblox passwords, cookies, or session tokens.
