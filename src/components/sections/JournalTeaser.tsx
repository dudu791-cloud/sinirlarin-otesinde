import { getTranslations } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

export default async function JournalTeaser() {
  const t = await getTranslations("journal");
  const bullets = t.raw("bullets") as string[];

  return (
    <section className="bg-stone-deep py-20 sm:py-28">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <SectionLabel>{t("eyebrow")}</SectionLabel>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            {t("body")}
          </p>
          <div className="mt-8">
            <Button href="/kesif-defteri" variant="primary">
              {t("cta")}
            </Button>
          </div>
        </div>

        <ul className="space-y-4 rounded-2xl border border-line bg-stone/70 p-8">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-sm text-ink">
              <span
                aria-hidden
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
              />
              {bullet}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
