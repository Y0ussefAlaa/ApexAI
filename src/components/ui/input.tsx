/**
 * <Input> — the text field from the design: 48px tall, sunken background,
 * purple border and ring on focus. Used by the sign in / sign up forms.
 */
import { cn } from "@/lib/utils";

// Shared with <PasswordInput>, which adds room for its show/hide button.
export const inputClassName =
  "h-12 w-full min-w-0 rounded-lg border border-input bg-surface-sunken px-4 text-body text-foreground transition-colors placeholder:text-foreground-subtle outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-ring/50 aria-invalid:border-destructive disabled:opacity-50";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(inputClassName, className)} {...props} />;
}
