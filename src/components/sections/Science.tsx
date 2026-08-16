import { getTranslations } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";

export default async function Science() {
  const t = await getTranslations("science");
  const points = t.raw("points") as string[];

  return (
    <section id="kaynaklar" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <SectionLabel>{t("eyebrow")}</SectionLabel>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {t("title")}
          </h2>
        </div>

        <div>
          <p className="text-base leading-relaxed text-ink-soft">
            {t("body")}
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-ink">
                <span
                  aria-hidden
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moss"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
