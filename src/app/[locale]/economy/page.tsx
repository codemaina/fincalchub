import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { getEconomicIndicators } from "@/lib/fred";
import type { FredSeriesData } from "@/lib/fred";
import EconomyChart from "@/components/EconomyChart";
import AdSlot from "@/components/AdSlot";
import ErrorBoundary from "@/components/ErrorBoundary";
import { CardSkeleton } from "@/components/Skeleton";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.economy" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
  };
}

function IndicatorCard({
  titleKey,
  data,
  color,
  unit,
}: {
  titleKey: string;
  data: Omit<FredSeriesData, "id" | "title">;
  color: string;
  unit: string;
}) {
  const t = useTranslations("economy");

  const changeColor =
    data.change === null ? "var(--muted)" : data.change >= 0 ? "#10b981" : "#ef4444";

  return (
    <div
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "0.75rem",
        padding: "1.5rem",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "1rem",
        }}
      >
        <h3 style={{ fontWeight: 600, fontSize: "1rem", color: "var(--text)" }}>
          {t(titleKey as "gdp" | "inflation" | "interestRate" | "unemployment")}
        </h3>
        {data.change !== null && (
          <span
            style={{
              fontSize: "0.8125rem",
              fontWeight: 600,
              color: changeColor,
              backgroundColor: `${changeColor}18`,
              padding: "0.2rem 0.5rem",
              borderRadius: "999px",
            }}
          >
            {data.change >= 0 ? "+" : ""}
            {data.change.toFixed(2)}
            {unit}
          </span>
        )}
      </div>
      <div style={{ marginBottom: "1.25rem" }}>
        <span style={{ fontSize: "2rem", fontWeight: 800, color: "var(--text)" }}>
          {data.latestValue !== null ? `${data.latestValue.toFixed(2)}${unit}` : t("noData")}
        </span>
      </div>
      <ErrorBoundary
        fallback={
          <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontSize: "0.875rem" }}>
            {t("error")}
          </div>
        }
      >
        <EconomyChart observations={data.observations} color={color} unit={unit} />
      </ErrorBoundary>
      <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.75rem" }}>
        {t("chartTitle")}
      </p>
    </div>
  );
}

async function EconomyIndicators() {
  const t = await getTranslations("economy");
  const indicators = await getEconomicIndicators();

  const cards = [
    { titleKey: "gdp", data: indicators.gdp, color: "#3b82f6", unit: "%" },
    { titleKey: "inflation", data: indicators.cpi, color: "#f59e0b", unit: "%" },
    { titleKey: "interestRate", data: indicators.fed, color: "#10b981", unit: "%" },
    { titleKey: "unemployment", data: indicators.unemployment, color: "#ef4444", unit: "%" },
  ];

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {cards.map(({ titleKey, data, color, unit }) => (
          <IndicatorCard key={titleKey} titleKey={titleKey} data={data} color={color} unit={unit} />
        ))}
      </div>
      <p style={{ marginTop: "1.5rem", fontSize: "0.8125rem", color: "var(--muted)" }}>
        {t("source")}
      </p>
    </>
  );
}

function IndicatorsSkeleton() {
  return (
    <div
      style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}
    >
      {Array.from({ length: 4 }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export default async function EconomyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;
  const t = await getTranslations("economy");

  return (
    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: "0.5rem",
          }}
        >
          {t("title")}
        </h1>
        <p style={{ color: "var(--muted)" }}>{t("description")}</p>
      </div>

      <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          <Suspense fallback={<IndicatorsSkeleton />}>
            <EconomyIndicators />
          </Suspense>
          <div style={{ marginTop: "2rem" }}>
            <AdSlot id="economy-below-chart" />
          </div>
        </div>
        <div style={{ flex: "0 0 300px", minWidth: "200px" }}>
          <AdSlot id="economy-sidebar" />
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: t("title"),
            description: t("description"),
          }),
        }}
      />
    </div>
  );
}
