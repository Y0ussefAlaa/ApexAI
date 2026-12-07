# Recipes

Step-by-step answers to "how do I…".

## Add a landing section

1. Text: add a namespace (e.g. `"Pricing": { … }`) to `messages/en.json` and `messages/ar.json`.
2. File: create `src/features/marketing/sections/pricing.tsx`:

   ```tsx
   /**
    * Pricing — plans and what each includes.
    */
   import { useTranslations } from "next-intl";
   import { Section } from "@/components/layout/section";
   import { SectionHeader } from "@/components/layout/section-header";
   import { sectionIds } from "@/config/site";

   export function Pricing() {
     const t = useTranslations("Pricing");
     return (
       <Section id={sectionIds.pricing}>
         <SectionHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
         {/* content */}
       </Section>
     );
   }
   ```
3. Anchor: add `pricing: "pricing"` to `sectionIds` in `src/config/site.ts` (and to `mainNav` if it belongs in the header).
4. Place it in `src/app/[locale]/(marketing)/page.tsx`.
5. Check `/en` and `/ar`, desktop and phone width. Run `npm run check:messages`.

## Add a page (e.g. /about)

1. Create `src/app/[locale]/(marketing)/about/page.tsx` (it gets the header and footer automatically):

   ```tsx
   import type { Metadata } from "next";
   import { getTranslations } from "next-intl/server";
   import { useTranslations } from "next-intl";
   import { Section } from "@/components/layout/section";

   export async function generateMetadata(): Promise<Metadata> {
     const t = await getTranslations("About");
     return { title: t("title") };   // becomes "About · Apex"
   }

   export default function AboutPage() {
     const t = useTranslations("About");
     return <Section>{/* … */}</Section>;
   }
   ```
2. Add the `About` texts to both messages files.
3. The route already exists in `routes` (`config/site.ts`), so footer links start working.
4. Add `"/about"` to `paths` in `src/app/sitemap.ts`.

## Add a reusable component

- Generic (could be on any page)? → `src/components/ui/` or `components/layout/`.
- Belongs to one product area? → `src/features/<area>/components/`.
- Start the file with a one-line comment, accept `className`, merge with `cn()`, no outer margins.

## Change a sample number

Edit `src/data/demo-business.ts`. Percentages like −12% and 81% are computed from it, so every section updates together.

## Hide or show a landing section

`hiddenSections` in `src/config/site.ts` lists the sections that are switched off (now: Who it's for,
Trust, FAQ). Their files and texts stay in the project. Remove a name from the list to show the
section again; its header/footer link (if it has one, like FAQ) comes back by itself.

## Show the hidden FAQ questions (pricing, export)

(The FAQ section itself is hidden for now — see the recipe above.)

1. Write the answers in both messages files (`Faq.items.pricing.answer`, `Faq.items.export.answer`).
2. Add `"pricing"` and `"export"` to `visibleQuestions` in `src/features/marketing/sections/faq.tsx`.

## Add a data source chip

Add `{ key: "shopify", dot: "bg-success" }` to `src/config/data-sources.ts` and `"shopify": "Shopify"` under `Sources` in both messages files.

## Add a color or text size

1. Color: add `--name: #hex;` in `:root` and `--color-name: var(--name);` in `@theme inline` (`globals.css`).
2. Text size: add `--text-name` (+ `--text-name--line-height`) in `@theme`, and `"name"` in the list in `src/lib/utils.ts`.

## Set the real domain

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL=https://your-domain.com`. On Vercel, add it under Project → Settings → Environment Variables.

## Change the contact email

`contactEmail` in `src/config/site.ts`.

## Update the share images

The images in `public/og/` are 1200×630 PNGs. Replace them with new exports (same names), e.g. a frame from Figma.
