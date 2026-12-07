/**
 * <Stat> — a labelled number with an optional note ("Revenue · $132,000 · −12%").
 * <StatCard> — the same inside a rounded card.
 * Used on the landing (How it works, Ask Apex) and later in the real dashboard.
 * Presentational only: it receives ready-to-show strings, it doesn't format.
 * Numbers inside `value` count up when the card scrolls into view.
 */
import { AnimatedNumber } from "@/components/ui/animated-number";
import { cn } from "@/lib/utils";
import { textTone, type TextTone } from "./tones";

export type StatProps = {
  label: string;
  value: string;
  valueTone?: TextTone;
  /** small line under the value; a string or several colored parts */
  note?: React.ReactNode;
  noteTone?: TextTone;
  /** md = 18px value (cards), lg = 22px value (chat answer) */
  size?: "md" | "lg";
  className?: string;
};

export function Stat({ label, value, valueTone = "default", note, noteTone = "muted", size = "md", className }: StatProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <p className="text-caption text-muted-foreground">{label}</p>
      <p className={cn("mt-1 font-medium", size === "lg" ? "text-title" : "text-lg/[1.2]", textTone[valueTone])}>
        <AnimatedNumber value={value} />
      </p>
      {note ? <div className={cn("mt-[3px] text-meta", textTone[noteTone])}>{note}</div> : null}
    </div>
  );
}

export function StatCard({ highlighted = false, className, ...stat }: StatProps & { highlighted?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border px-[17px] py-[15px]",
        highlighted ? "border-brand/50 bg-brand/6" : "border-line/8",
        className,
      )}
    >
      <Stat {...stat} />
    </div>
  );
}
