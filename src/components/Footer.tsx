import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Footer({ locale }: { locale: string }) {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "3rem 1rem 2rem",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "2rem",
            marginBottom: "2rem",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "0.75rem" }}>
              <span
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, var(--accent), var(--accent2))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                FinCalc
              </span>
              <span
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 400,
                  background: "linear-gradient(135deg, var(--accent), var(--accent2))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Hub
              </span>
            </div>
            <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>{t("tagline")}</p>
          </div>

          {/* Tools */}
          <div>
            <h3 style={{ fontWeight: 600, marginBottom: "1rem", fontSize: "0.875rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {t("tools")}
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { key: "economy", href: "/economy" },
                { key: "dividends", href: "/dividends" },
                { key: "exchange", href: "/exchange" },
                { key: "compound", href: "/compound" },
              ].map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={`/${locale}${href}`}
                    style={{ fontSize: "0.875rem", color: "var(--text)", textDecoration: "none", opacity: 0.8 }}
                  >
                    {nav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 style={{ fontWeight: 600, marginBottom: "1rem", fontSize: "0.875rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {t("company")}
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li>
                <Link href={`/${locale}/about`} style={{ fontSize: "0.875rem", color: "var(--text)", textDecoration: "none", opacity: 0.8 }}>
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} style={{ fontSize: "0.875rem", color: "var(--text)", textDecoration: "none", opacity: 0.8 }}>
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 style={{ fontWeight: 600, marginBottom: "1rem", fontSize: "0.875rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {t("legal")}
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li>
                <Link href={`/${locale}/privacy-policy`} style={{ fontSize: "0.875rem", color: "var(--text)", textDecoration: "none", opacity: 0.8 }}>
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/terms`} style={{ fontSize: "0.875rem", color: "var(--text)", textDecoration: "none", opacity: 0.8 }}>
                  {t("terms")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
            {t("adDisclosure")}
          </p>
          <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
            &copy; {new Date().getFullYear()} FinCalcHub. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
