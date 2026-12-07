/**
 * <DisplayHeading> — the big condensed headings (hero, section titles, final CTA).
 * One place for the font, sizes and the Arabic adjustments.
 */
import { cn } from "@/lib/utils";

const sizes = {
  hero: "text-hero-mobile md:text-hero",
  section: "text-h2-mobile md:text-h2",
  compact: "text-h2-mobile md:text-h2-compact",
  cta: "text-cta-mobile md:text-cta",
  /** auth pages: titles that sit in a 400px form column */
  form: "text-h2-mobile md:text-display-sm",
  /** app pages: the title at the top of each page (<PageHeader>) */
  page: "text-page-title",
};

type DisplayHeadingProps = {
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
};

export function DisplayHeading({ as: Tag = "h2", size = "section", className, children }: DisplayHeadingProps) {
  return (
    <Tag
      className={cn(
        "font-display font-semibold text-balance text-foreground",
        sizes[size],
        // Arabic: taller lines, no letter-spacing (it breaks joined letters), condensed width
        "rtl:leading-[1.3] rtl:tracking-normal rtl:font-stretch-condensed",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
