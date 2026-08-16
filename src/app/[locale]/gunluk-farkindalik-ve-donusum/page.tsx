import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import { Link } from "@/i18n/navigation";
import { days, guides, partTitle } from "@/content/gunluk-farkindalik/tr";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dailyPractice" });
  return { title: t("title") };
}

export default async function DailyPracticePage({
  params,
}: PageProps<"/[locale]/gunluk-farkindalik-ve-donusum">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("dailyPractice");

  if (locale !== "tr") {
    return (
      <section className="py-16 sm:py-24">
        <Container className="max-w-xl">
          <SectionLabel>{t("eyebrow")}</SectionLabel>
          <h1 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            {t("notAvailable")}
          </p>
          <Link
            href="/"
            className="mt-6 inline-block text-sm font-medium text-moss hover:text-moss-deep"
          >
            {t("backHome")}
          </Link>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <SectionLabel>{t("eyebrow")}</SectionLabel>
        <h1 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          {t("intro")}
        </p>

        <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
          {partTitle}
        </p>

        <ol className="mt-4 divide-y divide-line border-y border-line">
          {days.map((entry) => (
            <li key={entry.slug}>
              <Link
                href={`/gunluk-farkindalik-ve-donusum/${entry.slug}`}
                className="flex items-baseline gap-4 py-4 transition-colors hover:bg-stone-deep/40"
              >
                <span className="w-14 shrink-0 font-display text-lg text-moss">
                  {t("dayLabel")} {entry.day}
                </span>
                <span className="text-sm text-ink">{entry.title}</span>
              </Link>
            </li>
          ))}
        </ol>

        {guides.length > 0 && (
          <>
            <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
              {t("bonusLabel")}
            </p>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/gunluk-farkindalik-ve-donusum/${guide.slug}`}
                    className="flex flex-col gap-1 py-4 transition-colors hover:bg-stone-deep/40"
                  >
                    <span className="text-sm text-ink">{guide.title}</span>
                    <span className="text-xs text-ink-soft">
                      {guide.subtitle}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </>
        )}
      </Container>
    </section>
  );
}
