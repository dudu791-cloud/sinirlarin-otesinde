import { getTranslations } from "next-intl/server";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import RootLine from "@/components/decor/RootLine";

export default async function Hero() {
  const t = await getTranslations("hero");

  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-16 hidden w-40 sm:right-12 sm:block md:w-48"
      >
        <RootLine variant="seed" />
      </div>

      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-moss">
            {t("eyebrow")}
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl">
            {t("headline")}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {t("sub")}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/gunluk-farkindalik-ve-donusum" variant="primary">
              {t("ctaPrimary")}
            </Button>
            <Button href="#approaches" variant="secondary">
              {t("ctaSecondary")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
