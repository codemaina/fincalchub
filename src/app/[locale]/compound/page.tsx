import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import CompoundClient from "./CompoundClient";
import AdSlot from "@/components/AdSlot";
import ErrorBoundary from "@/components/ErrorBoundary";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.compound" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
  };
}

export default async function CompoundPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;
  const t = await getTranslations("compound");

  return (
    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>
          {t("title")}
        </h1>
        <p style={{ color: "var(--muted)" }}>{t("description")}</p>
      </div>

      <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          <ErrorBoundary>
            <CompoundClient />
          </ErrorBoundary>
          <div style={{ marginTop: "2rem" }}>
            <AdSlot id="compound-below-chart" />
          </div>
        </div>
        <div style={{ flex: "0 0 300px", minWidth: "200px" }}>
          <AdSlot id="compound-sidebar" />
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: t("title"),
            description: t("description"),
            applicationCategory: "FinanceApplication",
          }),
        }}
      />
    </div>
  );
}
