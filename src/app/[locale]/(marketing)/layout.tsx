import { useTranslations } from "next-intl";
import { SiteFooter } from "@/features/marketing/components/site-footer";
import { SiteHeader } from "@/features/marketing/components/site-header";

// Everything public (landing, about, privacy…) shares this header and footer.
// The logged-in app will get its own group later: app/[locale]/(app)/layout.tsx
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Nav");

  return (
    // overflow-x-clip: the hero glow is wider than the screen; this stops sideways scrolling
    <div className="overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        {t("skipToContent")}
      </a>
      <SiteHeader />
      {/* The 1280px content column */}
      <main id="main" className="mx-auto max-w-[80rem]">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
