import Link from "next/link";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import AdSlot from "@/components/AdSlot";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      url: `https://fincalchub.com/${locale}`,
    },
    alternates: {
      canonical: `https://fincalchub.com/${locale}`,
    },
  };
}

function HeroSection({ locale }: { locale: string }) {
  const t = useTranslations("home.hero");

  return (
    <section
      style={{
        background: "linear-gradient(135deg, var(--accent) 0%, #0f2a4a 60%, #0a0f1e 100%)",
        padding: "5rem 1rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glassmorphism orbs */}
      <div
        style={{
          position: "absolute",
          top: "-30%",
          right: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(245,158,11,0.07)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-20%",
          left: "10%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "rgba(59,130,246,0.08)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(245,158,11,0.15)",
            color: "#f59e0b",
            border: "1px solid rgba(245,158,11,0.3)",
            borderRadius: "999px",
            padding: "0.35rem 1rem",
            fontSize: "0.8125rem",
            fontWeight: 600,
            marginBottom: "1.5rem",
            letterSpacing: "0.03em",
          }}
        >
          FREE — No Registration Required
        </div>
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.75rem)",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.15,
            marginBottom: "1.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          {t("title")}
        </h1>
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: "rgba(255,255,255,0.75)",
            maxWidth: "600px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.7,
          }}
        >
          {t("subtitle")}
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "center",
          }}
        >
          {[
            { label: t("ctaEconomy"), href: `/${locale}/economy`, primary: true },
            { label: t("ctaDividends"), href: `/${locale}/dividends`, primary: false },
            { label: t("ctaExchange"), href: `/${locale}/exchange`, primary: false },
            { label: t("ctaCompound"), href: `/${locale}/compound`, primary: false },
          ].map(({ label, href, primary }) => (
            <Link
              key={href}
              href={href}
              style={{
                padding: "0.8125rem 1.625rem",
                borderRadius: "0.625rem",
                fontWeight: 600,
                fontSize: "0.9375rem",
                textDecoration: "none",
                minHeight: "48px",
                display: "inline-flex",
                alignItems: "center",
                backgroundColor: primary ? "#f59e0b" : "rgba(255,255,255,0.1)",
                color: primary ? "#000" : "#fff",
                border: primary ? "none" : "1px solid rgba(255,255,255,0.25)",
                transition: "opacity 0.15s, transform 0.15s",
                cursor: "pointer",
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolsSection({ locale }: { locale: string }) {
  const t = useTranslations("home.tools");

  const tools = [
    {
      key: "economy",
      href: `/${locale}/economy`,
      badge: "FRED API",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
      color: "#3b82f6",
    },
    {
      key: "dividends",
      href: `/${locale}/dividends`,
      badge: "Yahoo Finance",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      color: "#10b981",
    },
    {
      key: "exchange",
      href: `/${locale}/exchange`,
      badge: "180+ Currencies",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      color: "#f59e0b",
    },
    {
      key: "compound",
      href: `/${locale}/compound`,
      badge: "Interactive Chart",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
      color: "#8b5cf6",
    },
  ];

  return (
    <section style={{ padding: "5rem 1rem", backgroundColor: "var(--bg)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "clamp(1.625rem, 3vw, 2.375rem)",
              fontWeight: 700,
              color: "var(--text)",
              marginBottom: "0.75rem",
              letterSpacing: "-0.01em",
            }}
          >
            {t("title")}
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto" }}>
            {t("subtitle")}
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(268px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {tools.map(({ key, href, badge, icon, color }) => (
            <Link
              key={key}
              href={href}
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "0.875rem",
                padding: "1.75rem",
                textDecoration: "none",
                color: "var(--text)",
                display: "block",
                transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "0.75rem",
                  backgroundColor: `${color}18`,
                  color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                }}
              >
                {icon}
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <h3 style={{ fontWeight: 700, fontSize: "1.125rem" }}>{t(`${key}.title`)}</h3>
                <span
                  style={{
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    color,
                    backgroundColor: `${color}15`,
                    padding: "0.2rem 0.5rem",
                    borderRadius: "999px",
                    whiteSpace: "nowrap",
                    marginLeft: "0.5rem",
                    marginTop: "0.2rem",
                  }}
                >
                  {badge}
                </span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: "0.9375rem", lineHeight: 1.65 }}>
                {t(`${key}.description`)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const t = useTranslations("home.features");

  const features = [
    {
      key: "free",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      key: "realtime",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      key: "global",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
    {
      key: "privacy",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
    },
  ];

  return (
    <section style={{ padding: "5rem 1rem", backgroundColor: "var(--surface)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "clamp(1.625rem, 3vw, 2.375rem)",
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.01em",
            }}
          >
            {t("title")}
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {features.map(({ key, icon }) => (
            <div
              key={key}
              style={{
                backgroundColor: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "0.875rem",
                padding: "1.5rem",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "0.625rem",
                  backgroundColor: "rgba(245,158,11,0.12)",
                  color: "var(--accent2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1rem",
                }}
              >
                {icon}
              </div>
              <h3 style={{ fontWeight: 600, marginBottom: "0.5rem", fontSize: "1rem" }}>
                {t(`${key}.title`)}
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.65 }}>
                {t(`${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const t = useTranslations("home.stats");

  const stats = [
    { value: "180+", key: "currencies" },
    { value: "4", key: "indicators" },
    { value: "7", key: "languages" },
    { value: "1h", key: "updates" },
  ];

  return (
    <section
      style={{
        padding: "4rem 1rem",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "2rem",
            textAlign: "center",
          }}
        >
          {stats.map(({ value, key }) => (
            <div key={key}>
              <div
                style={{
                  fontSize: "2.75rem",
                  fontWeight: 800,
                  color: "var(--accent2)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                }}
              >
                {value}
              </div>
              <div style={{ color: "var(--muted)", fontSize: "0.875rem", fontWeight: 500 }}>
                {t(key)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <HeroSection locale={locale} />
      <ToolsSection locale={locale} />
      <StatsSection />
      <FeaturesSection />
      {/* AdSense — bottom only, NOT above fold */}
      <section style={{ padding: "2rem 1rem", backgroundColor: "var(--surface)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <AdSlot id="home-bottom" />
        </div>
      </section>
    </>
  );
}
