import { getLocale, getTranslations } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { days as trDays } from "@/content/gunluk-farkindalik/tr";

export default async function DailyPracticeTeaser() {
  const t = await getTranslations("dailyPracticeTeaser");
  const locale = await getLocale();
  const preview = locale === "tr" ? trDays.slice(0, 3) : [];

  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <SectionLabel>{t("eyebrow")}</SectionLabel>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-2 text-sm font-medium text-moss">{t("subtitle")}</p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            {t("body")}
          </p>
          <div className="mt-8">
            <Button href="/gunluk-farkindalik-ve-donusum" variant="primary">
              {t("cta")}
            </Button>
          </div>
        </div>

        {preview.length > 0 && (
          <ol className="space-y-3">
            {preview.map((entry) => (
              <li
                key={entry.slug}
                className="flex items-baseline gap-4 rounded-2xl border border-line bg-stone-deep/50 p-5"
              >
                <span className="font-display text-lg text-moss">
                  {t("dayLabel")} {entry.day}
                </span>
                <span className="text-sm text-ink">{entry.title}</span>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </section>
  );
}
