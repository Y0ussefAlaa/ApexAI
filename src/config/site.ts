/**
 * Site-wide settings: name, URL, links, section anchors and navigation lists.
 * Components read from here, so a link or anchor is changed in one place.
 */

export const siteConfig = {
  name: "Apex",
  /** the public address, used for share previews and the sitemap (set it in .env.local) */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: "hello@example.com", // TODO: real team email
} as const;

// Pages. Forgot password, about, contact, privacy and terms don't exist yet:
// their links show the 404 page until the pages are created (see docs/roadmap.md).
export const routes = {
  home: "/",
  signIn: "/sign-in",
  signUp: "/sign-up",
  forgotPassword: "/forgot-password",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  // The app (logged-in pages, app/[locale]/(app)/)
  dashboard: "/dashboard",
  chat: "/chat",
  insights: "/insights",
  approvals: "/approvals",
  activity: "/activity",
  data: "/data",
  team: "/team",
} as const;

// Section anchors: used by the nav AND by each section's id,
// so renaming a section can never break a link.
export const sectionIds = {
  walkthrough: "walkthrough",
  problem: "problem",
  howItWorks: "how-it-works",
  aiAgent: "ai-agent",
  features: "features",
  whoItsFor: "who-its-for",
  trust: "trust",
  faq: "faq",
} as const;

export type SectionKey = keyof typeof sectionIds;

// Landing sections switched off for now. Their code and texts stay in the project;
// remove a name from this list to show the section (and its nav link) again.
export const hiddenSections: readonly SectionKey[] = ["whoItsFor", "trust", "faq"];

export const isSectionShown = (key: SectionKey) => !hiddenSections.includes(key);

// `key` = translation key in messages/*.json → "Nav". Links to hidden sections are left out.
export const mainNav = (
  [
    { key: "walkthrough", hash: sectionIds.walkthrough },
    { key: "problem", hash: sectionIds.problem },
    { key: "howItWorks", hash: sectionIds.howItWorks },
    { key: "aiAgent", hash: sectionIds.aiAgent },
    { key: "features", hash: sectionIds.features },
    { key: "faq", hash: sectionIds.faq },
  ] as const
).filter((item) => isSectionShown(item.key));

// `key` = translation key in messages/*.json → "Footer"
export const companyNav = [
  { key: "about", href: routes.about },
  { key: "contactUs", href: routes.contact },
] as const;

export const legalNav = [
  { key: "privacy", href: routes.privacy },
  { key: "terms", href: routes.terms },
] as const;

// The app sidebar. `key` = translation key in messages/*.json → "App" (the page's title),
// and the page's icon in features/app-shell/components/nav-icons.ts.
// The daily loop: see what changed → ask why → approve actions → check what happened.
export const appNav = [
  { key: "dashboard", href: routes.dashboard },
  { key: "chat", href: routes.chat },
  { key: "insights", href: routes.insights },
  { key: "approvals", href: routes.approvals },
  { key: "activity", href: routes.activity },
] as const;

// Second group of the sidebar: setting things up
export const workspaceNav = [
  { key: "data", href: routes.data },
  { key: "team", href: routes.team },
] as const;

export type AppPageKey = (typeof appNav)[number]["key"] | (typeof workspaceNav)[number]["key"];
