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
  };
}

function HeroSection({ locale }: { locale: string }) {
  const t = useTranslations("home.hero");
  const tNav = useTranslations("nav");

  return (
    <section
      style={{
        background: "linear-gradient(135deg, var(--accent) 0%, #0f2a4a 50%, var(--bg) 100%)",
        padding: "5rem 1rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glassmorphism accent */}
      <div
        style={{
          position: "absolute",
          top: "-50%",
          right: "-20%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "rgba(245, 158, 11, 0.08)",
          filter: "blur(80px)",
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
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.2,
            marginBottom: "1.5rem",
          }}
        >
          {t("title")}
        </h1>
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: "rgba(255,255,255,0.8)",
            maxWidth: "640px",
            margin: "0 auto 2.5rem",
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
                padding: "0.75rem 1.5rem",
                borderRadius: "0.5rem",
                fontWeight: 600,
                fontSize: "0.9375rem",
                textDecoration: "none",
                minHeight: "44px",
                display: "inline-flex",
                alignItems: "center",
                backgroundColor: primary ? "var(--accent2)" : "rgba(255,255,255,0.1)",
                color: primary ? "#000" : "#fff",
                border: primary ? "none" : "1px solid rgba(255,255,255,0.3)",
                transition: "transform 0.15s, opacity 0.15s",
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
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
        </svg>
      ),
    },
    {
      key: "dividends",
      href: `/${locale}/dividends`,
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ),
    },
    {
      key: "exchange",
      href: `/${locale}/exchange`,
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      ),
    },
    {
      key: "compound",
      href: `/${locale}/compound`,
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
          <polyline points="17 6 23 6 23 12"/>
        </svg>
      ),
    },
  ];

  return (
    <section style={{ padding: "5rem 1rem", backgroundColor: "var(--bg)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>
            {t("title")}
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto" }}>
            {t("subtitle")}
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {tools.map(({ key, href, icon }) => (
            <Link
              key={key}
              href={href}
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "0.75rem",
                padding: "2rem",
                textDecoration: "none",
                color: "var(--text)",
                display: "block",
                transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ color: "var(--accent2)", marginBottom: "1rem" }}>{icon}</div>
              <h3 style={{ fontWeight: 700, fontSize: "1.125rem", marginBottom: "0.5rem" }}>
                {t(`${key}.title`)}
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.9375rem", lineHeight: 1.6 }}>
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
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
    },
    {
      key: "realtime",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
    },
    {
      key: "global",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      ),
    },
    {
      key: "privacy",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      ),
    },
  ];

  return (
    <section style={{ padding: "5rem 1rem", backgroundColor: "var(--surface)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>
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
                borderRadius: "0.75rem",
                padding: "1.5rem",
              }}
            >
              <div style={{ color: "var(--accent2)", marginBottom: "0.75rem" }}>{icon}</div>
              <h3 style={{ fontWeight: 600, marginBottom: "0.5rem" }}>{t(`${key}.title`)}</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>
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
    { value: "1", key: "updates" },
  ];

  return (
    <section style={{ padding: "4rem 1rem", backgroundColor: "var(--bg)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "1.5rem",
            textAlign: "center",
          }}
        >
          {stats.map(({ value, key }) => (
            <div key={key}>
              <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--accent2)" }}>
                {value}
              </div>
              <div style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.25rem" }}>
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
      <FeaturesSection />
      <StatsSection />
      {/* AdSense — bottom only, NOT above fold */}
      <section style={{ padding: "2rem 1rem", backgroundColor: "var(--surface)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <AdSlot id="home-bottom" />
        </div>
      </section>
    </>
  );
}
