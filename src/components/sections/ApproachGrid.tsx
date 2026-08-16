import { getTranslations } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Card from "@/components/ui/Card";
import RootLine from "@/components/decor/RootLine";

type Item = { title: string; body: string };

export default async function ApproachGrid() {
  const t = await getTranslations("approaches");
  const items = t.raw("items") as Item[];

  return (
    <section
      id="approaches"
      className="relative scroll-mt-20 bg-stone-deep py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-6 top-10 hidden w-40 md:block"
      >
        <RootLine variant="branch" />
      </div>

      <Container>
        <div className="max-w-xl">
          <SectionLabel>{t("eyebrow")}</SectionLabel>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            {t("intro")}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.title} title={item.title} body={item.body} />
          ))}
        </div>
      </Container>
    </section>
  );
}
