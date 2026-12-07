# Conventions

These rules keep the project easy to grow from a landing page into the full app.

## Files and names

- File names: `kebab-case.tsx` (`how-it-works.tsx`). Components: `PascalCase` named exports (`export function HowItWorks`).
- One section per file. One main component per file; small private helpers can live at the bottom of the same file.
- Every file starts with a short comment: what it is and where it's used.
- Imports use the `@/` alias (`@/components/ui/button`), never long `../../..` paths.
- No barrel `index.ts` files: import from the file itself, so editor tabs and search stay clear.

## Components

1. **Server by default.** Add `"use client"` only to small leaf components that need state, effects or browser APIs.
2. **No outer margins inside reusable components.** The parent decides spacing (`className="mt-6"`).
3. **Accept `className`** on reusable components and merge it with `cn()`.
4. **Presentational pieces don't fetch or format.** Pass them ready-to-show strings (see [architecture.md](architecture.md#4-data-flow-numbers-on-the-landing)).
5. Reuse before creating: check `components/` and `features/dashboard|agent` first.

## Text

- **No hard-coded text in JSX.** Every string goes in `messages/en.json` **and** `messages/ar.json` with the same key.
- Natural case in the messages ("The problem"); uppercase comes from CSS (`ltr:uppercase`), because Arabic has no capitals.
- Run `npm run check:messages` after editing messages.

## Numbers and dates

- Never type a number into JSX. Read it from `data/demo-business.ts` (later: the API) and format with `lib/format.ts`.
- `lib/format.ts` keeps Western digits in both languages, uses the real minus sign (−) and protects numbers inside Arabic sentences.

## Styling

- **Tokens only.** `bg-card`, `text-muted-foreground`, `border-line/10`, `text-h2`… No hex colors in components. Need a new color or size? Add a token in `app/globals.css` first (and new text sizes in `lib/utils.ts`).
- **Direction-neutral classes.** Use `ms-/me-`, `ps-/pe-`, `start-/end-`, `text-start/text-end`, `border-s/border-e`, `rounded-s/rounded-e` instead of left/right.
- Use `rtl:` only for things that must flip: arrows (`rtl:rotate-180`) and gradient direction (`rtl:bg-linear-to-l`). Never flip logos or media icons (play).
- Arabic text: no uppercase and no letter-spacing (`ltr:uppercase`, `rtl:tracking-normal`) — letter-spacing breaks joined letters.
- When a value can't be a class (a bar height from data), use `style={{ height }}`.
- Write Tailwind class names out in full. Tailwind can't see `bg-${color}`; map to full names instead (see `features/dashboard/components/tones.ts`).

## Links and navigation

- Import `Link`, `redirect`, `usePathname`, `useRouter` from `@/i18n/navigation`, not `next/link` / `next/navigation`.
- Paths come from `routes` and anchors from `sectionIds` in `config/site.ts`.

## Accessibility

- One `<h1>` per page (the hero). Section titles are `<h2>`, card titles `<h3>`.
- Decorative shapes get `aria-hidden`. Charts get a text label (`aria-label` or readable values).
- Interactive things are real `<button>` / `<a>` elements. Prefer native elements (`<details>` for the FAQ).
- Visible focus styles stay on (`focus-visible:ring-*`).
- The header has a "Skip to content" link; the menu closes with Escape.

## Git (suggested)

- Branches: `feature/<name>`, `fix/<name>`.
- Commit messages: short imperative ("Add trust section", "Fix Arabic chart labels").
- Run `npm run lint && npm run check:messages && npm run build` before pushing.
