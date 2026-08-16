import { getTranslations } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";

type Point = { title: string; body: string };

export default async function Need() {
  const t = await getTranslations("need");
  const points = t.raw("points") as Point[];

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="max-w-xl">
          <SectionLabel>{t("eyebrow")}</SectionLabel>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            {t("body")}
          </p>
        </div>

        <div className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
          {points.map((point) => (
            <div key={point.title}>
              <h3 className="font-display text-lg text-ink">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
