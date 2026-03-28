import type { MetadataRoute } from "next";

const BASE_URL = "https://fincalchub.com";
const LOCALES = ["en", "fr", "es", "de", "pt", "zh", "ja"];
const PAGES = ["", "/economy", "/dividends", "/exchange", "/compound", "/about", "/contact", "/privacy-policy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const page of PAGES) {
      entries.push({
        url: `${BASE_URL}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "weekly" : page.includes("economy") || page.includes("dividends") || page.includes("exchange") ? "hourly" : "monthly",
        priority: page === "" ? 1 : page === "/economy" || page === "/dividends" || page === "/exchange" || page === "/compound" ? 0.8 : 0.5,
      });
    }
  }

  return entries;
}
