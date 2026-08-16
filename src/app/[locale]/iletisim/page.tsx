import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return { title: t("title") };
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/iletisim">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contactPage");

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-xl">
        <SectionLabel>{t("eyebrow")}</SectionLabel>
        <h1 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-soft">
          {t("body")}
        </p>

        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
            {t("emailLabel")}
          </p>
          <div className="mt-3">
            <Button href={`mailto:${t("email")}`} variant="secondary">
              {t("email")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
