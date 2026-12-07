"use client";

/**
 * <AuthForm> — the <form> element of the sign in / sign up pages (client component).
 * The fields stay server-rendered: they are passed in as children.
 *
 * Demo mode (there is no API yet): the browser checks the fields first (required,
 * email format, 8+ characters), then a valid form opens the app with sample data.
 * Nothing is sent or saved.
 *
 * TODO(backend): when the backend team decides how login works (sessions / JWT), call it
 * from here through src/lib/api/, show errors next to the fields, and open the app only
 * after it succeeds (see docs/roadmap.md, Phase 1).
 */
import { routes } from "@/config/site";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function AuthForm({ className, children }: { className?: string; children: React.ReactNode }) {
  const router = useRouter();

  return (
    <form
      // POST, so a submit before the page's JavaScript loads never puts the password in the URL
      method="post"
      onSubmit={(event) => {
        event.preventDefault();
        // replace, not push: the back button shouldn't return to the form
        router.replace(routes.dashboard);
      }}
      className={cn("flex w-full flex-col gap-5", className)}
    >
      {children}
    </form>
  );
}
