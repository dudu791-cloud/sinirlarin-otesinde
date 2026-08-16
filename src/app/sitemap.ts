import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { days, guides } from "@/content/gunluk-farkindalik/tr";

const baseUrl = "https://beyondlimits.com";
const paths = [
  "",
  "/kesif-defteri",
  "/iletisim",
  "/gunluk-farkindalik-ve-donusum",
];
const trOnlyPaths = [
  ...days.map((d) => `/gunluk-farkindalik-ve-donusum/${d.slug}`),
  ...guides.map((g) => `/gunluk-farkindalik-ve-donusum/${g.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const shared = paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${baseUrl}/${l}${path}`])
        ),
      },
    }))
  );

  const trOnly = trOnlyPaths.map((path) => ({
    url: `${baseUrl}/tr${path}`,
    lastModified: new Date(),
  }));

  return [...shared, ...trOnly];
}
