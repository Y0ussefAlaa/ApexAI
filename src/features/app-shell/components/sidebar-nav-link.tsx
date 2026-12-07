"use client";

/**
 * <SidebarNavLink> — one link of the app sidebar (client component:
 * it reads the current path to highlight the page you are on).
 */
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type SidebarNavLinkProps = {
  href: string;
  /** the page's icon, already rendered (a server component can't pass the icon component itself) */
  icon: React.ReactNode;
  children: React.ReactNode;
};

export function SidebarNavLink({ href, icon, children }: SidebarNavLinkProps) {
  // Without the language: "/dashboard", also on /ar/dashboard
  const pathname = usePathname();
  // Also highlighted on pages under it later (e.g. /approvals/123)
  const current = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "flex min-h-10 items-center gap-3 rounded-lg px-3 text-ui font-medium transition-colors",
        current ? "bg-brand/14 text-foreground" : "text-foreground-nav hover:bg-line/4 hover:text-foreground",
      )}
    >
      <span aria-hidden className={cn("shrink-0 [&_svg]:size-[18px]", current && "text-brand-soft")}>
        {icon}
      </span>
      {children}
    </Link>
  );
}
