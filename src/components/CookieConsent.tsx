"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

// The portfolio's one floating consent card: 720px at most, 14px radius, a hairline border over
// a blurred panel, both choices on one row. Only the colour tokens come from this site.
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
      data-cookie-banner
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-[calc(10px+env(safe-area-inset-bottom))] z-[100] mx-auto w-[calc(100vw-24px)] max-w-[720px] rounded-[14px] border border-[var(--border)] px-3 py-2.5 backdrop-blur-[14px] shadow-[0_18px_44px_-20px_rgba(0,0,0,0.45),0_2px_10px_-6px_rgba(0,0,0,0.3)] sm:bottom-4 sm:px-4 sm:py-2.5 [animation:consent-card-in_220ms_cubic-bezier(0.22,1,0.36,1)_both]"
      style={{ backgroundColor: "color-mix(in srgb, var(--surface) 92%, transparent)" }}
    >
      <style>{`@keyframes consent-card-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}@media (prefers-reduced-motion: reduce){[data-cookie-banner]{animation:none !important}}`}</style>
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
        <p className="line-clamp-2 min-w-0 flex-1 text-[11.5px] leading-[1.4] text-[var(--text)] sm:text-[12px]">
          {t("message")}
        </p>
        <div className="flex items-center justify-between gap-2 sm:shrink-0 sm:justify-end sm:gap-3">
          <button
            onClick={manage}
            className="inline-flex h-11 shrink-0 items-center px-1 text-[11.5px] whitespace-nowrap text-[var(--muted)] underline underline-offset-2 sm:text-[12px]"
          >
            {t("manage")}
          </button>
          <button
            onClick={accept}
            className="inline-flex h-11 w-[5.5rem] shrink-0 items-center justify-center rounded-[8px] text-[12px] font-semibold text-black transition-opacity hover:opacity-90 sm:w-[6.5rem]"
            style={{ backgroundColor: "var(--accent2)" }}
          >
            {t("accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
