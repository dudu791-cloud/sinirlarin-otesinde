import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import JournalForm from "@/components/journal/JournalForm";

type Prompt = { area: string; question: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "journalPage" });
  return { title: t("title") };
}

export default async function JournalPage({
  params,
}: PageProps<"/[locale]/kesif-defteri">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("journalPage");
  const prompts = t.raw("prompts") as Prompt[];

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-2xl">
        <SectionLabel>{t("eyebrow")}</SectionLabel>
        <h1 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-soft">
          {t("intro")}
        </p>
        <p className="mt-2 text-sm text-ink-soft/80">{t("privacyNote")}</p>

        <div className="mt-12">
          <JournalForm
            prompts={prompts}
            placeholder={t("placeholder")}
            savedLabel={t("saved")}
          />
        </div>
      </Container>
    </section>
  );
}
