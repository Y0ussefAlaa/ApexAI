/**
 * /dashboard — Overview: what changed in the business and what needs the owner today.
 * For now: the empty state of a new account (no data yet).
 * Next: the daily brief, numbers and charts, reusing features/dashboard (docs/roadmap.md, Phase 3).
 */
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { routes } from "@/config/site";
import { appNavIcons } from "@/features/app-shell/components/nav-icons";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("App.dashboard");
  return { title: t("title") }; // becomes "Overview · Apex"
}

export default function DashboardPage() {
  const t = useTranslations("App");
  const Icon = appNavIcons.dashboard;

  return (
    <>
      <PageHeader title={t("dashboard.title")} description={t("dashboard.description")} />
      <EmptyState
        className="mt-8"
        icon={<Icon />}
        title={t("dashboard.empty.title")}
        body={t("dashboard.empty.body")}
        action={
          <Link href={routes.data} className={buttonVariants({ size: "sm" })}>
            {t("addData")}
          </Link>
        }
      />
    </>
  );
}
