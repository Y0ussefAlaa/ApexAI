# Roadmap

The landing page is done. The folders are already shaped for the next phases.

## Phase 1 — Auth pages

```
src/app/[locale]/(auth)/
├─ layout.tsx          centered card layout (logo + language switch)
├─ sign-in/page.tsx
└─ sign-up/page.tsx
src/features/auth/components/   sign-in-form.tsx, sign-up-form.tsx …
```

The links (`routes.signIn`, `routes.signUp`) already point there. Decide with the backend team how
login works (sessions/JWT) and put API calls in `src/lib/api/`.

## Phase 2 — App shell

```
src/app/[locale]/(app)/
├─ layout.tsx          sidebar + top bar (logged-in area)
├─ dashboard/page.tsx
├─ chat/page.tsx
└─ settings/page.tsx
```

Protect the `(app)` group (check the session in its layout or in `proxy.ts`).

## Phase 3 — Dashboard

Reuse `src/features/dashboard/components/*` (stat cards, revenue chart, product bars, customer mix,
insights). Replace `data/demo-business.ts` with API data of the same shape. If charts need tooltips or
zoom, a chart library (e.g. Recharts) can be added inside these components only.

## Phase 4 — Chat with Apex

Reuse `src/features/agent/components/*`. Add a client component that holds the conversation state,
turns `SuggestedQuestions` rows into buttons and `ChatComposer` into a real form, and streams answers
from the backend.

## Phase 5 — Quality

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
