# URL Redirect

Every request to this deployment redirects instantly (HTTP `307`, no JS, no
delay) to a single fixed destination, configured via the `REDIRECT_URL`
environment variable. Change the destination by updating that env var —
nothing else to touch.

## How it works

- `api/redirect.js` — reads `REDIRECT_URL` from the environment and responds
  with a `307` redirect to it, with `Referrer-Policy: origin` so the
  destination sees your domain as the referrer
- `vercel.json` — rewrites every path to `/api/redirect`, so the deployment's
  own domain (any path on it) is the "link" you share

## Test locally

1. Copy the example env file and set your destination:
   ```
   cp .env.local.example .env.local
   ```
   then edit `.env.local`:
   ```
   REDIRECT_URL=https://example.com/wherever-you-want
   ```
2. Install and run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:3000 (or any path under it) — it redirects to
   `REDIRECT_URL`. Restart the dev server after changing `.env.local`; env
   vars are only read at startup.

## Deploy

Deploy this the same way you deploy any other project — connect the repo in
the Vercel dashboard (or however you normally do it) and push.

Then set the env var in Vercel:
1. Project → **Settings → Environment Variables**
2. Add `REDIRECT_URL` = your destination URL (apply to Production, and
   Preview/Development if you want)
3. **Redeploy** — Vercel doesn't apply env var changes to an
   already-running deployment; you need a new deployment for changes to
   take effect

## Notes

- Redirects use `307 Temporary Redirect`.
- `Referrer-Policy: origin` means the destination site sees your domain as
  the referrer, not the page the visitor actually clicked from, and not
  nothing.
