"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function ContactForm() {
  const t = useTranslations("contact");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = t("required");
    if (!formData.email.trim()) newErrors.email = t("required");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t("invalidEmail");
    }
    if (!formData.subject.trim()) newErrors.subject = t("required");
    if (!formData.message.trim()) newErrors.message = t("required");
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setStatus("loading");

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!formspreeId) {
      // Simulate success in dev without a real ID
      setTimeout(() => setStatus("success"), 800);
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Submit failed");
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.75rem 1rem",
    borderRadius: "0.5rem",
    border: "1px solid var(--border)",
    backgroundColor: "var(--surface)",
    color: "var(--text)",
    fontSize: "1rem",
    minHeight: "44px",
  };

  if (status === "success") {
    return (
      <div
        style={{
          backgroundColor: "rgba(16,185,129,0.1)",
          border: "1px solid #10b981",
          borderRadius: "0.75rem",
          padding: "2rem",
          textAlign: "center",
          color: "#10b981",
          fontWeight: 600,
          fontSize: "1.0625rem",
        }}
      >
        {t("success")}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {[
        { key: "name", type: "text", label: t("name"), multiline: false },
        { key: "email", type: "email", label: t("email"), multiline: false },
        { key: "subject", type: "text", label: t("subject"), multiline: false },
        { key: "message", type: "text", label: t("message"), multiline: true },
      ].map(({ key, type, label, multiline }) => (
        <div key={key}>
          <label
            htmlFor={key}
            style={{ display: "block", fontWeight: 500, fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.5rem" }}
          >
            {label}
          </label>
          {multiline ? (
            <textarea
              id={key}
              value={formData[key as keyof typeof formData]}
              onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
              rows={5}
              style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
            />
          ) : (
            <input
              id={key}
              type={type}
              value={formData[key as keyof typeof formData]}
              onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
              style={inputStyle}
            />
          )}
          {errors[key] && (
            <p style={{ color: "#ef4444", fontSize: "0.8125rem", marginTop: "0.25rem" }}>
              {errors[key]}
            </p>
          )}
        </div>
      ))}

      {status === "error" && (
        <p style={{ color: "#ef4444", fontSize: "0.875rem" }}>{t("error")}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        style={{
          padding: "0.875rem",
          borderRadius: "0.5rem",
          border: "none",
          backgroundColor: "var(--accent)",
          color: "#fff",
          fontWeight: 600,
          fontSize: "1rem",
          minHeight: "44px",
          opacity: status === "loading" ? 0.7 : 1,
        }}
      >
        {status === "loading" ? "..." : t("send")}
      </button>
    </form>
  );
}
