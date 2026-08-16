import Image from "next/image";
import { getTranslations } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import treeImage from "../../../public/images/koklen-agaci.png";

export default async function Closing() {
  const t = await getTranslations("closing");

  return (
    <section className="relative overflow-hidden bg-ink py-24 text-stone sm:py-32">
      <div aria-hidden className="absolute inset-0">
        <Image
          src={treeImage}
          alt=""
          fill
          placeholder="blur"
          className="object-cover object-top opacity-40 saturate-[0.7]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      </div>

      <Container className="relative text-center">
        <div className="mx-auto max-w-xl">
          <SectionLabel tone="gold">{t("eyebrow")}</SectionLabel>
          <h2 className="mt-5 font-display text-3xl leading-tight text-stone sm:text-4xl md:text-5xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-stone/75">
            {t("body")}
          </p>
          <div className="mt-9 flex justify-center">
            <Button href="/gunluk-farkindalik-ve-donusum" variant="onDark">
              {t("cta")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
