"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export default function CookieConsent() {
  const t = useTranslations("cookie");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setVisible(false);
  };

  const manage = () => {
    localStorage.setItem("cookie_consent", "managed");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        padding: "1rem",
        boxShadow: "0 -4px 16px rgba(0,0,0,0.1)",
      }}
      role="region"
      aria-label="Cookie consent"
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "1rem",
          justifyContent: "space-between",
        }}
      >
        <p style={{ fontSize: "0.875rem", color: "var(--text)", flex: "1 1 300px" }}>
          {t("message")}
        </p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button
            onClick={manage}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "0.5rem",
              border: "1px solid var(--border)",
              backgroundColor: "transparent",
              color: "var(--text)",
              fontSize: "0.875rem",
              fontWeight: 500,
              minHeight: "44px",
              minWidth: "44px",
            }}
          >
            {t("manage")}
          </button>
          <button
            onClick={accept}
            style={{
              padding: "0.5rem 1.25rem",
              borderRadius: "0.5rem",
              border: "none",
              backgroundColor: "var(--accent2)",
              color: "#000",
              fontSize: "0.875rem",
              fontWeight: 600,
              minHeight: "44px",
              minWidth: "44px",
            }}
          >
            {t("accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
