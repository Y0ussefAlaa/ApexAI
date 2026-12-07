/**
 * Site footer: logo + description, Product / Company / Contact columns,
 * then the copyright line and legal links.
 */
import { useTranslations } from "next-intl";
import { Logo } from "@/components/brand/logo";
import { companyNav, legalNav, mainNav, routes, siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";

const columnTitle = "font-display text-label text-muted-foreground ltr:uppercase rtl:tracking-normal";
const footerLink = "text-ui text-foreground-nav transition-colors hover:text-foreground";

export function SiteFooter() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");

  return (
    <footer className="mx-auto max-w-[80rem] border-t border-line/6 px-5 pt-20 pb-8 md:px-10">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-[22rem]">
          <Logo />
          <p className="mt-4 text-ui/[1.6] text-muted-foreground">{t("description")}</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className={columnTitle}>{t("product")}</p>
          {mainNav.map((item) => (
            <Link key={item.key} href={{ pathname: routes.home, hash: item.hash }} className={footerLink}>
              {nav(item.key)}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <p className={columnTitle}>{t("company")}</p>
          {companyNav.map((item) => (
            <Link key={item.key} href={item.href} className={footerLink}>
              {t(item.key)}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <p className={columnTitle}>{t("contact")}</p>
          <a href={`mailto:${siteConfig.contactEmail}`} className="text-ui text-foreground-secondary hover:text-foreground">
            {siteConfig.contactEmail}
          </a>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-4 border-t border-line/6 pt-6 text-meta text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>{t("rights")}</p>
        <div className="flex gap-6">
          {legalNav.map((item) => (
            <Link key={item.key} href={item.href} className="hover:text-foreground">
              {t(item.key)}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
