import { notFound } from "next/navigation";

// This page never renders (it always 404s), so skip Next's instant-navigation check for it.
export const instant = false;

// Any unknown address inside a language (e.g. /en/xyz) shows app/[locale]/not-found.tsx
export default function CatchAllPage() {
  notFound();
}
