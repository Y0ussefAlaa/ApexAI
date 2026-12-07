/**
 * Shared color "tones" for dashboard pieces, so every chart and number
 * uses the same meaning for the same color.
 * The class names are written out in full on purpose: Tailwind only
 * generates CSS for class names it can see in the code.
 */

export type TextTone = "default" | "negative" | "warning" | "muted";

export const textTone: Record<TextTone, string> = {
  default: "text-foreground",
  negative: "text-destructive",
  warning: "text-warning",
  muted: "text-muted-foreground",
};

export type StatusTone = "warning" | "info" | "success";

export const statusTone: Record<StatusTone, { dot: string; tag: string }> = {
  warning: { dot: "bg-warning", tag: "border-warning/40 text-warning" },
  info: { dot: "bg-info", tag: "border-info/40 text-info" },
  success: { dot: "bg-success", tag: "border-success/40 text-success" },
};
