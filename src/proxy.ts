/**
 * Proxy (Next.js 16's new name for middleware.ts).
 * Redirects "/" to "/en" or "/ar" based on the browser language.
 */
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and files with an extension (images, fonts…)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
