/**
 * Server-only helper: does a file exist in /public?
 * Lets the page show the intro video only once its file has been added.
 * Static pages run this at build time; `npm run dev` runs it on every refresh.
 * (Never import this file from a "use client" component — it uses Node's fs.)
 */
import { existsSync } from "node:fs";
import path from "node:path";

export function isPublicFileAvailable(src: string): boolean {
  if (/^https?:\/\//.test(src)) return true; // hosted elsewhere: trust the URL
  return existsSync(path.join(/* turbopackIgnore: true */ process.cwd(), "public", src));
}
