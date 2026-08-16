import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "./LocaleSwitcher";
import MobileNav from "./MobileNav";

export default async function Header() {
  const t = await getTranslations("nav");

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-stone/85 backdrop-blur">
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-base tracking-tight text-ink"
        >
          Sınırların Ötesinde
        </Link>

        <nav
          aria-label="Ana menü"
          className="hidden items-center gap-6 whitespace-nowrap text-sm text-ink-soft lg:flex"
        >
          <a href="#approaches" className="hover:text-ink">
            {t("approaches")}
          </a>
          <Link href="/gunluk-farkindalik-ve-donusum" className="hover:text-ink">
            {t("dailyPractice")}
          </Link>
          <Link href="/kesif-defteri" className="hover:text-ink">
            {t("journal")}
          </Link>
          <Link href="/iletisim" className="hover:text-ink">
            {t("contact")}
          </Link>
        </nav>

        <div className="flex items-center gap-5">
          <LocaleSwitcher />
          <Link
            href="/gunluk-farkindalik-ve-donusum"
            className="hidden rounded-full bg-moss px-4 py-2 text-xs font-medium text-stone transition-colors hover:bg-moss-deep lg:inline-flex"
          >
            {t("cta")}
          </Link>
          <MobileNav
            labels={{
              approaches: t("approaches"),
              dailyPractice: t("dailyPractice"),
              journal: t("journal"),
              contact: t("contact"),
              open: t("menuOpen"),
              close: t("menuClose"),
            }}
          />
        </div>
      </div>
    </header>
  );
}
