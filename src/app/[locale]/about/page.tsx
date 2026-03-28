import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
  };
}

function AboutContent({ locale }: { locale: string }) {
  const t = useTranslations("about");

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>
        {t("title")}
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: "3rem", fontSize: "1.0625rem" }}>
        {t("description")}
      </p>

      {/* Mission */}
      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.375rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--text)" }}>
          {t("mission.title")}
        </h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>{t("mission.body")}</p>
      </section>

      {/* Tools */}
      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.375rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--text)" }}>
          {t("tools.title")}
        </h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>{t("tools.body")}</p>
      </section>

      {/* Data Sources */}
      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.375rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--text)" }}>
          {t("data.title")}
        </h2>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {(["fred", "yahoo", "exchangerate"] as const).map((key) => (
            <li
              key={key}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.75rem",
                color: "var(--muted)",
                lineHeight: 1.6,
              }}
            >
              <span style={{ color: "var(--accent2)", fontWeight: 700, flexShrink: 0 }}>•</span>
              {t(`data.${key}`)}
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "0.75rem",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "1.375rem", fontWeight: 700, marginBottom: "0.75rem" }}>
          {t("contact.title")}
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: "1.25rem" }}>{t("contact.body")}</p>
        <Link
          href={`/${locale}/contact`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "0.75rem 2rem",
            borderRadius: "0.5rem",
            backgroundColor: "var(--accent2)",
            color: "#000",
            fontWeight: 600,
            textDecoration: "none",
            minHeight: "44px",
          }}
        >
          {t("contact.cta")}
        </Link>
      </section>
    </div>
  );
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <AboutContent locale={locale} />;
}
