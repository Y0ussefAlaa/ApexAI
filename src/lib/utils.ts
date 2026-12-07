/**
 * cn() — joins class names and resolves Tailwind conflicts.
 * cn("px-4", cond && "px-6") → "px-6"
 */
import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge must know our custom text sizes (text-h2, text-meta…),
// otherwise it confuses them with text colors and drops one of the classes.
// Keep this list in sync with the type scale in src/app/globals.css.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "hero", "hero-mobile", "cta", "cta-mobile",
        "h2", "h2-compact", "h2-mobile", "display-sm", "page-title", "number",
        "title-lg", "title",
        "body-xl", "body-lg", "body-md", "body",
        "ui", "meta", "caption", "label",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
