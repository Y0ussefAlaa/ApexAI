# Roadmap

The landing page is done. The auth pages and the app shell work with sample data; the app pages
are filled in one by one in the order below. The picture of the whole product (every app screen,
sample day, approval rules) is the "Apex — Web App Vision" canvas (link in `CLAUDE.md`).

## Phase 1 — Auth pages (screens done, demo mode)

```
src/app/[locale]/(auth)/
├─ layout.tsx          skip link; the two-column frame is features/auth/components/auth-shell.tsx
├─ sign-in/page.tsx
└─ sign-up/page.tsx
src/features/auth/components/   sign-in-form.tsx, sign-up-form.tsx, showcases …
```

Demo mode for now: once the browser accepts the fields, the form opens `/dashboard`
(`auth-form.tsx`). Nothing is sent or saved.

What's left: decide with the backend team how login works (sessions/JWT), put API calls in
`src/lib/api/`, call them from `auth-form.tsx`, show errors next to the fields, and open the app only
after login succeeds. Also still open: is "Continue with Google" part of the product? (the button does
nothing yet), and a `/forgot-password` page (the link 404s for now).

## Phase 2 — App shell (done)

```
src/app/[locale]/(app)/
├─ layout.tsx          skip link + <AppShell>: sidebar on desktop, top bar + ☰ menu on phones
├─ dashboard/page.tsx  Overview
├─ chat/page.tsx       Ask Apex
├─ insights/page.tsx
├─ approvals/page.tsx
├─ activity/page.tsx   Activity log
├─ data/page.tsx
└─ team/page.tsx       Team & roles
src/features/app-shell/components/   app-shell, app-sidebar, sidebar-nav-link, mobile-nav, nav-icons
```

Each page has its title (`<PageHeader>`) and, until its phase is built, the empty state of a new
account (`<EmptyState>`).
The sidebar links come from `appNav` and `workspaceNav` in `config/site.ts`. The person and the
business in the sidebar are sample texts (`Demo.account` in the messages).

What's left, once login exists: protect the `(app)` group (check the session in its layout or in
`proxy.ts` and send visitors who aren't signed in to `/sign-in`), make "Sign out" end the session, and
show the real person and business. Settings, Reports and Notifications get a sidebar link when they
have a page.

## Phase 3 — Data (`/data`, screens done with sample data)

Upload Excel/CSV files, match their columns to Apex's fields, and check the rows (missing values,
duplicates) before importing. Everything after this phase reads this data.

```
src/features/data/components/
├─ source-list.tsx     the files Apex reads: rows, last update, problems, % complete
└─ import-review.tsx   one file on its way in: steps, column matches, first check, Import (client)
src/data/demo-files.ts the sample files and the sample import (the shapes the API should send)
```

Sample mode for now: the page shows five sample sources and one sample file (`orders_dec_week1.xlsx`)
waiting to be imported. The owner confirms the one unsure match ("Rep" → a team member), then
"Import" shows the result. Nothing is uploaded or saved.

What's left, with the backend team: an "Upload Excel or CSV" button that sends the file; the API
answers with the draft (`ImportDraft`: columns, suggested matches, check results) and
`import-review.tsx` shows it unchanged; "Import" sends the confirmed matches. Also agree on the list
of Apex fields, and decide whether Google Sheets is connected in the MVP. Not built yet (in the
canvas): the Tables, Business terms and Import history tabs.

## Phase 4 — Overview (`/dashboard`)

Reuse `src/features/dashboard/components/*` (stat cards, revenue chart, product bars, customer mix,
insights). Replace `data/demo-business.ts` with API data of the same shape. If charts need tooltips or
zoom, a chart library (e.g. Recharts) can be added inside these components only.

## Phase 5 — Ask Apex (`/chat`)

Reuse `src/features/agent/components/*`. Add a client component that holds the conversation state,
turns `SuggestedQuestions` rows into buttons and `ChatComposer` into a real form, and streams answers
from the backend.

## Phase 6 — Insights, approvals, activity log, team

`/insights` (what Apex found, with the numbers behind it), `/approvals` (suggested actions waiting for
a decision), `/activity` (who did what, when) and `/team` (members and who can approve what).

## Phase 7 — Quality

- Tests: Vitest + Testing Library for components, Playwright for `/en` and `/ar` flows.
- Analytics and error tracking.
- Page speed check (Lighthouse) on a phone.

## Open questions (content)

| Item | Where to change |
| --- | --- |
| Real contact email (now `hello@example.com`) | `src/config/site.ts` |
| Confirm the four trust promises (encryption, read-only, checkable answers, delete data) | `messages/*.json` → `Trust` |
| Pricing answer, then show the question | `messages/*.json` → `Faq.items.pricing`, `sections/faq.tsx` |
| Report export answer, then show the question | `messages/*.json` → `Faq.items.export`, `sections/faq.tsx` |
| Review the drafted FAQ answers (data, accuracy, security) | `messages/*.json` → `Faq.items` |
| Currency for the sample numbers (USD now) | `src/lib/format.ts` → `CURRENCY` |
| Pages behind footer links (about, contact, privacy, terms) | see [recipes.md](recipes.md#add-a-page-eg-about) |
