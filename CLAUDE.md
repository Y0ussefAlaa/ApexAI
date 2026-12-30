# Apex web — notes for Claude Code

@AGENTS.md

## Who I'm working with
- Youssef, the only frontend developer on the graduation project **Apex** (an AI business agent:
  owners connect sales / inventory / payments and ask questions in English or Arabic).
- **Reply in Egyptian Arabic**, keep technical terms in English. Code, comments and docs stay in English.
- Explain clearly and step by step; he wants to understand the structure, not just get code.
- Don't add features beyond the Figma design unless he asks; ask with options first when something is a product decision.

## Project status
- The landing page is **done** (all 11 sections, English + Arabic/RTL, desktop + mobile), matching Figma.
- Hidden for now on Youssef's request: Who it's for, Trust, FAQ (and the FAQ nav link). Their code and
  texts stay; `hiddenSections` in `src/config/site.ts` switches them back on.
- Changed on request after Figma: the vertical chart bars are narrower (revenue 48px, weekly orders 32px),
  and the charts in AI Agent and Features replay their bars every 4 s while on screen, in a different
  order each time (`replayEvery` on `<AnimateOnView>`, `CHART_REPLAY_MS` in `src/lib/motion.ts`).
- Added after the design: numbers count up and chart bars grow when scrolled into view;
  the side lines of the page column were removed on request.
- Intro video: `public/videos/apex-demo.webm` (AV1, small) with `apex-demo.mp4` as fallback, plus a poster.
  It downloads after the page loads, near the screen (`docs/video.md`). It autoplays muted, loops, no controls,
  pauses off screen; sound turns on at 80% on the visitor's first click/tap/key (browsers block autoplay with sound).
- Deployment: GitHub repo `Y0ussefAlaa/ApexAI` (branch `main`) → Vercel (chosen over Netlify).
  Check `git status` / the Vercel dashboard for where this stands. Env var: `NEXT_PUBLIC_SITE_URL`.

## Stack and must-knows
- Next.js 16.5 (App Router, `src/`, Turbopack, `cacheComponents: true`, `proxy.ts` instead of middleware),
  React 19, TypeScript, Tailwind CSS 4 (config in `src/app/globals.css`), next-intl 4 (`next/root-params`).
- Next.js docs for this exact version: `node_modules/next/dist/docs/`.
- Read `docs/project-structure.md` and `docs/conventions.md` before adding or moving files. Key rules:
  server components by default; all text in `messages/en.json` + `messages/ar.json`; numbers from
  `src/data/demo-business.ts` formatted with `src/lib/format.ts`; tokens only (no hex in components);
  logical classes (ms/me/ps/pe/start/end); `Link` from `@/i18n/navigation`.
- Before finishing a change: `npm run lint && npm run check:messages && npm run build`, and check `/en` and `/ar`.

## Design source (Figma)
- File key `tdJIQTXnhp8PlPoBPXumFa` (file "APEX"), Page 1.
- Frames: landing v2 EN `214:2`, AR `224:153`, Mobile EN `225:301`, Components board `216:34`.
- Tokens are Figma variables in the collection "Apex".
- App screens are not in Figma. The vision is Claude's canvas "Apex — Web App Vision"
  (https://claude.ai/artifact/SSLBBWZCQLvecognbWENXx, private to Youssef): product map, Overview,
  Ask Apex, Insights, Approvals, Activity log, Data import, Team & roles, Arabic phone chat.

## Open items (waiting on Youssef / the team)
- Real contact email (now `hello@example.com`) → `src/config/site.ts`.
- Confirm the four trust promises with the backend team → `messages/*.json` → `Trust` (section hidden for now).
  The "read-only, never edits" promise conflicts with the PDF, where Apex acts after approval.
- Landing vs the PDF: How it works stops at "Take Action" (no approve → act → log); Who it's for leads
  with retail and cafés, while the PDF targets distribution companies first.
- Surface color: the palette says `#131416`, `--card` in `globals.css` is `#111214`.
- FAQ answers for pricing and export (hidden until written) → `messages/*.json` + `visibleQuestions` in `sections/faq.tsx`
  (the whole FAQ section is hidden for now).
- Review the three FAQ answers drafted by Claude (data, accuracy, security).
- Pages behind links: forgot-password, about, contact, privacy, terms (they 404 for now).
- Auth backend: how login works (sessions/JWT), and whether Google sign-in stays (the button does nothing yet).

## Next step
- Auth works in demo mode: a valid form opens `/dashboard`, nothing is sent (`features/auth/components/auth-form.tsx`).
  Connect it when the API exists, then protect the `(app)` group.
- The app shell is built: `src/app/[locale]/(app)/` + `src/features/app-shell/`. Seven pages;
  all but `/data` show a title and an empty state.
- `/data` works with sample data (`src/data/demo-files.ts`, `src/features/data/`): connected sources
  + one import (match columns, confirm, first check, Import). Nothing is uploaded; real upload waits
  for the API (the draft shape `ImportDraft` is what the API should send).
- Next: fill Overview (`features/dashboard`), then Ask Apex (`features/agent`). See `docs/roadmap.md`.
