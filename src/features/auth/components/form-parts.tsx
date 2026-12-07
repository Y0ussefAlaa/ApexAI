/**
 * Small pieces shared by the sign in and sign up forms:
 * the title block, the Google button, the "or" divider and a labelled field.
 */
import { DisplayHeading } from "@/components/layout/display-heading";
import { Eyebrow } from "@/components/layout/eyebrow";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Eyebrow + page title (the page's only <h1>) + one line under it */
export function AuthFormHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="flex flex-col gap-3.5">
      <Eyebrow>{eyebrow}</Eyebrow>
      <DisplayHeading as="h1" size="form">
        {title}
      </DisplayHeading>
      <p className="text-body-md text-muted-foreground">{subtitle}</p>
    </div>
  );
}

/**
 * "Continue with Google". TODO(backend): not connected yet; it does nothing
 * until the team decides whether Google sign-in is part of the product.
 */
export function GoogleButton({ label }: { label: string }) {
  return (
    <button type="button" className={cn(buttonVariants({ variant: "secondary" }), "w-full")}>
      <GoogleIcon />
      {label}
    </button>
  );
}

/** A thin line with a word in the middle ("or with email") */
export function OrDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3.5 text-meta text-foreground-subtle">
      <span aria-hidden className="h-px flex-1 bg-line/8" />
      {label}
      <span aria-hidden className="h-px flex-1 bg-line/8" />
    </div>
  );
}

type FieldProps = {
  id: string;
  label: string;
  /** something on the end side of the label row (e.g. "Forgot password?") */
  action?: React.ReactNode;
  /** a short note under the field, linked to it with aria-describedby by the caller */
  hint?: { id: string; text: string };
  className?: string;
  children: React.ReactNode;
};

/** Label above a field, with an optional link next to the label and a hint below */
export function Field({ id, label, action, hint, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-ui font-medium text-foreground-secondary">
          {label}
        </label>
        {action}
      </div>
      {children}
      {hint && (
        <p id={hint.id} className="text-meta text-muted-foreground">
          {hint.text}
        </p>
      )}
    </div>
  );
}

// Google's "G". Its four colors are fixed by Google's brand rules,
// which is why this is the one place with hex colors instead of tokens.
function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}
