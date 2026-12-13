# Styling & tokens

Everything lives in `src/app/globals.css`. Values are measured from the Figma file.

## Colors

| Class | Value | Used for |
| --- | --- | --- |
| `bg-background` | `#08090a` | the page |
| `text-foreground` | `#f7f8f8` | main text |
| `bg-card` | `#111214` | panels, chat window, video box |
| `bg-muted` | `#1c1d21` | chat bubble |
| `bg-surface-sunken` | `#0b0c0d` | inputs, final CTA box |
| `text-muted-foreground` | `#8a8f98` | secondary text |
| `text-foreground-secondary` | `#e4e6e8` | readable text inside cards |
| `text-foreground-nav` | `#a9adb4` | nav links, chips |
| `text-foreground-subtle` | `#5d626b` | big decorative numbers, inactive marks |
| `bg-primary` | `#4c55c4` | buttons |
| `bg-brand` | `#5c66cf` | accents, charts |
| `text-brand-soft` | `#a3a9e3` | "With Apex" labels |
| `text-brand-foreground` | `#c3c7ef` | text on brand-tinted surfaces |
| `from-gradient-from` → `via-gradient-via` → `to-gradient-to` | `#9198e6` → `#6b74d6` → `#5b85c8` | hero headline |
| `text-destructive` | `#f87171` | drops, negative numbers |
| `bg-success` / `bg-warning` / `bg-info` | `#4ade80` / `#fbbf24` / `#60a5fa` | status |
| `bg-chart-new` | `#38bdf8` | "new customers" in charts |

**Lines:** `line` is solid white, so you choose the opacity: `border-line/6` (section lines),
`border-line/10` (boxes), `bg-line/2` (very light fill). `border-border` is the 8% default.

## Light mode, dark mode, system

The values above are the dark theme (the default). Its brand is a **calm indigo** (`#4c55c4` buttons),
chosen over Figma's purple because the purple looked too bright on phones. Light mode keeps
Figma's purple (`#6a5cf5`). Both use the **same token names**: light values live in
`:root[data-theme="light"]` in `globals.css` (not in Figma yet). So components need nothing special:
`bg-card`, `text-foreground`, `border-line/10` switch by themselves (in light mode `line` is near-black).

- The visitor picks **Light / Dark / System**. System follows the device (`prefers-color-scheme`)
  and changes live when the device switches.
- Two switches, same choice: `<ThemeMenu>` (one icon button + dropdown) in page headers (site header,
  sign in / sign up), and `<ThemeSwitcher>` (three icon buttons, like EN | AR) in the mobile menu and
  the app sidebar.
- The choice is saved in `localStorage` (`apex-theme`) and applied before the first paint by
  `<ThemeScript>` in the root layout, which sets `data-theme-preference` (the choice) and
  `data-theme="light"` (what is shown) on `<html>` (`lib/theme.ts`, `components/layout/theme-script.tsx`).
- Variants: `light:` = light mode is showing (rare exceptions, e.g. see-through chart bars that look
  washed out on white: `bg-brand/40 light:bg-brand/55` in `features/dashboard/components/revenue-chart.tsx`);
  `pref-light:` / `pref-dark:` / `pref-system:` = the visitor's choice (the switches use them, so the
  chosen option is right before React runs).

## Type scale

| Class | Size / line height | Font | Used for |
| --- | --- | --- | --- |
| `text-hero` | 112 / 1.1 | Barlow Condensed | hero headline (`text-hero-mobile` 46px) |
| `text-cta` | 95 / 1.1 | Barlow Condensed | final CTA (`text-cta-mobile` 44px) |
| `text-h2` | 77.8 / 1 | Barlow Condensed | section titles (`text-h2-mobile` 40px) |
| `text-h2-compact` | 72 / 1 | Barlow Condensed | title next to the chat panel |
| `text-display-sm` | 60 / 1.05 | Barlow Condensed | auth page titles (sign in, sign up) |
| `text-page-title` | 36 / 1.05 | Barlow Condensed | the title at the top of each app page (`<PageHeader>`) |
| `text-number` | 44 / 1.2 | both | 01 / 02 / 03, "$132,000" |
| `text-title-lg` | 24 / 1.2 | Barlow | problem row titles |
| `text-title` | 22 / 1.2 | Barlow | card titles |
| `text-body-xl` / `-lg` / `-md` / `body` | 20 / 18 / 17 / 16, 1.6 | Barlow | paragraphs |
| `text-ui` | 15 / 1.2 | Barlow | nav links, suggestions |
| `text-meta` | 13 / 1.2 | Barlow | notes, legends |
| `text-caption` | 12 / 1.2 | Barlow | chart labels, card labels |
| `text-label` | 13 / 1.2, +0.14em | Barlow Condensed | eyebrows (uppercase in English) |

Fonts: `font-sans` (Barlow) and `font-display` (Barlow Condensed). Arabic letters automatically use
Noto Sans Arabic (it's next in both stacks). Big headings use `<DisplayHeading>`, which also sets the
Arabic adjustments (taller lines, no letter-spacing, condensed width).

> Adding a text size: add `--text-<name>` in `globals.css` **and** `"<name>"` in the list in `src/lib/utils.ts`,
> otherwise `cn()` may drop it.

## Custom utilities

| Class | What |
| --- | --- |
| `bg-hero-glow` | purple radial glow behind the hero |
| `bg-cta-glow` | glow rising from the bottom of the final CTA box |

Define new ones with `@utility name { … }` at the end of `globals.css`.

## Animations

Numbers count up and chart bars grow the first time they scroll into view.

| What | How |
| --- | --- |
| A counting number | `<AnimatedNumber value="$132,000" />` — finds the number inside the text and counts it (`Stat` already does this for its value) |
| Bars that grow | wrap the chart in `<AnimateOnView>`, give each bar `growUp` (vertical) or `growFromStart` (horizontal) from `features/dashboard/components/bar-animation.ts`, plus `style={{ transitionDelay }}` for a cascade |

- The final values are in the HTML from the server; the animation only starts in the browser.
- With "reduce motion" on in the system settings, nothing moves — everything shows in its final state.
- Speed: `duration` prop on `AnimatedNumber` (default 1200 ms), `duration-700` in `bar-animation.ts`.
- Replays: give a chart `replayEvery={CHART_REPLAY_MS}` (4000 ms, in `lib/motion.ts`) and its bars
  shrink and grow again while the chart is on screen, each time in a different order (end → start,
  middle out, all together with a small bounce, start → end). The values never change. Bars need the
  `data-bar` attribute. The AI Agent and Features charts on the landing use it; nothing replays with
  "reduce motion" on.

## Layout rhythm

- Page column: `max-w-[80rem]` (1280px) with thin side lines (`(marketing)/layout.tsx`).
- `<Section>`: `px-5 py-14` on phones, `md:px-10 md:py-24`, `lg:py-34` (136px) on desktop.
- Breakpoints: Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280).

## RTL checklist

- `ms/me/ps/pe/start/end` instead of left/right.
- Arrows: `rtl:rotate-180`. Gradients: `rtl:bg-linear-to-l`.
- Logos and play icons: never flipped.
- Arabic text: `rtl:tracking-normal`, no uppercase.
- Check every change on `/ar` too.

## shadcn/ui (optional)

The token names follow shadcn/ui, so `npx shadcn@latest init` then `npx shadcn@latest add dialog`
(for example) will pick up the Apex colors. When it asks, keep `src/app/globals.css` as the CSS file
and `@/components/ui` as the components folder. Re-check that the init didn't overwrite the tokens.
