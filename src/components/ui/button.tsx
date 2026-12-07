import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Matches the Figma "Button" component: Type (primary/secondary) × Size (lg/sm).
// For links styled as buttons: <Link className={buttonVariants({ size: "sm" })}>
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-lg whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-primary font-semibold text-primary-foreground hover:bg-primary/90",
        secondary: "border border-line/16 font-medium text-foreground hover:bg-line/6",
      },
      size: {
        lg: "h-12 px-6 text-base [&_svg]:size-[18px]",
        sm: "h-[38px] px-[19px] text-ui [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
