/**
 * The Apex logo: <LogoMark> (the icon, exported from Figma) and <Logo> (icon + name).
 * Brand marks are never mirrored in Arabic.
 */
import { cn } from "@/lib/utils";

export function LogoMark({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 21 26" fill="none" aria-hidden className={className} {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.44605 7.51014L4.96294 7.64189L4.52375 7.90541L0.571052 11.8581L0.2197 12.5608L0.175781 13.1757L0.307538 13.6588L0.571052 14.098L4.52375 18.0507L5.22646 18.402L5.84132 18.4459L6.32443 18.3142L6.76362 18.0507L10.7163 14.098L11.0677 13.3953L11.1116 12.7804L10.9798 12.2973L10.7163 11.8581L6.76362 7.90541L6.06092 7.55405L5.44605 7.51014ZM7.46632 0.175676L6.93929 0.307433L6.32443 0.658784L5.97308 1.01014L5.62173 1.625L5.48997 2.15203V2.72297L5.62173 3.25L5.97308 3.86487L15.0643 12.9561L5.97308 22.0912L5.62173 22.7061L5.48997 23.2331L5.53389 24.0236L5.7974 24.6824L6.32443 25.2973L6.93929 25.6486L7.46632 25.7804H8.03727L8.56429 25.6486L9.17916 25.2973L20.0711 14.4054L20.4663 13.6588L20.5542 13.2635V12.6926L20.4224 12.1655L20.0711 11.5507L9.17916 0.658784L8.43254 0.263514L8.03727 0.175676H7.46632Z"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span dir="ltr" className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <LogoMark className="h-[26px] w-auto" />
      <span className="font-display text-2xl leading-none font-semibold">Apex</span>
    </span>
  );
}
