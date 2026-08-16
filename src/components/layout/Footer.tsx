import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Footer() {
  const t = await getTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-stone-deep">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-lg text-ink">Sınırların Ötesinde</p>
          <p className="mt-1 text-sm text-ink-soft">{t("footer.tagline")}</p>
        </div>

        <nav
          aria-label={t("nav.home")}
          className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-soft"
        >
          <a href="#approaches" className="hover:text-ink">
            {t("nav.approaches")}
          </a>
          <Link href="/gunluk-farkindalik-ve-donusum" className="hover:text-ink">
            {t("nav.dailyPractice")}
          </Link>
          <Link href="/kesif-defteri" className="hover:text-ink">
            {t("nav.journal")}
          </Link>
          <Link href="/iletisim" className="hover:text-ink">
            {t("nav.contact")}
          </Link>
        </nav>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-6 py-5 text-xs text-ink-soft/80 sm:px-8">
          © {year} Sınırların Ötesinde. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
