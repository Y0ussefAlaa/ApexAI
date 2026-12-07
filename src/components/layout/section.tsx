/**
 * <Section> — the outer box of every landing section.
 * Gives the same side padding, vertical rhythm and top line everywhere.
 */
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  /** thin line at the top, like every section in the design */
  bordered?: boolean;
};

// Spacing from Figma: 56px / 20px on mobile, 136px / 40px on desktop.
export function Section({ id, className, children, bordered = true }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative px-5 py-14 md:px-10 md:py-24 lg:py-34",
        bordered && "border-t border-line/6",
        className,
      )}
    >
      {children}
    </section>
  );
}
