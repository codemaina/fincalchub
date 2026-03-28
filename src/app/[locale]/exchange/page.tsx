import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { getExchangeRates, CURRENCY_NAMES } from "@/lib/exchange";
import AdSlot from "@/components/AdSlot";
import ExchangeClient from "./ExchangeClient";
import ErrorBoundary from "@/components/ErrorBoundary";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.exchange" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
  };
}

export default async function ExchangePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;
  const t = await getTranslations("exchange");
  const ratesData = await getExchangeRates("USD");

  return (
    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>
          {t("title")}
        </h1>
        <p style={{ color: "var(--muted)" }}>{t("description")}</p>
      </div>

      <ErrorBoundary>
        <ExchangeClient
          initialRates={ratesData.rates}
          initialBase={ratesData.base}
          lastUpdated={ratesData.lastUpdated}
          currencyNames={CURRENCY_NAMES}
        />
      </ErrorBoundary>

      <div style={{ marginTop: "2rem" }}>
        <AdSlot id="exchange-below-calculator" />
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
