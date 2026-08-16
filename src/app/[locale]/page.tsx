import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import Need from "@/components/sections/Need";
import DailyPracticeTeaser from "@/components/sections/DailyPracticeTeaser";
import ApproachGrid from "@/components/sections/ApproachGrid";
import Science from "@/components/sections/Science";
import JournalTeaser from "@/components/sections/JournalTeaser";
import Closing from "@/components/sections/Closing";

export default async function HomePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Need />
      <DailyPracticeTeaser />
      <ApproachGrid />
      <Science />
      <JournalTeaser />
      <Closing />
    </>
  );
}
