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

// Pages. Sign in/up, about, contact, privacy and terms don't exist yet:
// their links show the 404 page until the pages are created (see docs/roadmap.md).
export const routes = {
  home: "/",
  signIn: "/sign-in",
  signUp: "/sign-up",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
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

// `key` = translation key in messages/*.json → "Nav"
export const mainNav = [
  { key: "howItWorks", hash: sectionIds.howItWorks },
  { key: "aiAgent", hash: sectionIds.aiAgent },
  { key: "features", hash: sectionIds.features },
  { key: "faq", hash: sectionIds.faq },
] as const;

// `key` = translation key in messages/*.json → "Footer"
export const companyNav = [
  { key: "about", href: routes.about },
  { key: "contactUs", href: routes.contact },
] as const;

export const legalNav = [
  { key: "privacy", href: routes.privacy },
  { key: "terms", href: routes.terms },
] as const;
