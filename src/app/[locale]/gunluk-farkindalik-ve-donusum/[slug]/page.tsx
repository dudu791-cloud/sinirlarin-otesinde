import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import MarkdownBody from "@/components/journal/MarkdownBody";
import DailyNote from "@/components/journal/DailyNote";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { days, guides, partTitle } from "@/content/gunluk-farkindalik/tr";

export function generateStaticParams() {
  const slugs = [...days.map((d) => d.slug), ...guides.map((g) => g.slug)];
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "tr") {
    const t = await getTranslations({ locale, namespace: "dailyPractice" });
    return { title: t("title") };
  }
  const entry = days.find((d) => d.slug === slug) ?? guides.find((g) => g.slug === slug);
  return { title: entry?.title };
}

export default async function DailyPracticeEntryPage({
  params,
}: PageProps<"/[locale]/gunluk-farkindalik-ve-donusum/[slug]">) {
  const { locale, slug } = await params;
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

  const dayIndex = days.findIndex((d) => d.slug === slug);
  const entry = dayIndex >= 0 ? days[dayIndex] : undefined;
  const guide = entry ? undefined : guides.find((g) => g.slug === slug);

  if (!entry && !guide) {
    notFound();
  }

  const prev = dayIndex > 0 ? days[dayIndex - 1] : undefined;
  const next =
    dayIndex >= 0 && dayIndex < days.length - 1 ? days[dayIndex + 1] : undefined;

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-2xl">
        <Link
          href="/gunluk-farkindalik-ve-donusum"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft hover:text-ink"
        >
          ← {t("backToList")}
        </Link>

        {entry ? (
          <>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-moss">
              {partTitle}
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
              {t("dayLabel")} {entry.day} — {entry.title}
            </h1>

            <div className="mt-8">
              <MarkdownBody body={entry.body} />
            </div>

            <DailyNote
              slug={entry.slug}
              question={entry.noteQuestion}
              placeholder={t("notePlaceholder")}
              savedLabel={t("saved")}
            />

            <p className="mt-6 text-xs text-ink-soft">
              {t("dayLabel")} {entry.day} / {entry.totalDays} — {entry.stage} 🌱
            </p>

            <nav className="mt-10 flex items-center justify-between border-t border-line pt-6 text-sm">
              {prev ? (
                <Link
                  href={`/gunluk-farkindalik-ve-donusum/${prev.slug}`}
                  className="text-ink-soft hover:text-ink"
                >
                  ← {t("prevDay")}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/gunluk-farkindalik-ve-donusum/${next.slug}`}
                  className="text-ink-soft hover:text-ink"
                >
                  {t("nextDay")} →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </>
        ) : guide ? (
          <>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-moss">
              {t("bonusLabel")}
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
              {guide.title}
            </h1>
            <p className="mt-2 text-sm text-ink-soft">{guide.subtitle}</p>

            <div className="mt-8">
              <MarkdownBody body={guide.body} />
            </div>
          </>
        ) : null}
      </Container>
    </section>
  );
}
