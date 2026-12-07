# Deployment

## Environment variables

| Name | Example | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://apex.example.com` | absolute links in share previews, canonical URLs, sitemap |

Locally: copy `.env.example` to `.env.local`. Never commit `.env.local`.

## Vercel (simplest for Next.js)

1. Push the project to GitHub.
2. On vercel.com → **Add New → Project** → import the repository (framework is detected).
3. Add `NEXT_PUBLIC_SITE_URL` under **Settings → Environment Variables**.
4. Deploy. Every push to the main branch redeploys; pull requests get preview links.

## Any Node.js host

```bash
npm ci
npm run build
npm run start        # serves on port 3000 (PORT=8080 npm run start to change)
```

Node.js 20.9 or newer is required by Next.js 16.

## Before every deploy

```bash
npm run lint
npm run check:messages
npm run build
```

Then open `/en` and `/ar`, on a desktop and a phone.

## Notes

- The landing is static HTML (prerendered), so it's fast and cheap to host.
- The intro video must be in `public/videos/` at build time — see [video.md](video.md).
- After setting the real domain, test link previews with https://www.opengraph.xyz or by pasting the link in WhatsApp.
