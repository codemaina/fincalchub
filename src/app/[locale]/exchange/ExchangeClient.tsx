"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { POPULAR_CURRENCIES } from "@/lib/exchange";

interface ExchangeClientProps {
  initialRates: Record<string, number>;
  initialBase: string;
  lastUpdated: string;
  currencyNames: Record<string, string>;
}

export default function ExchangeClient({
  initialRates,
  initialBase,
  lastUpdated,
  currencyNames,
}: ExchangeClientProps) {
  const t = useTranslations("exchange");
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState(initialBase);
  const [toCurrency, setToCurrency] = useState("EUR");

  const allCurrencies = useMemo(() => Object.keys(initialRates).sort(), [initialRates]);

  const result = useMemo(() => {
    const num = parseFloat(amount);
    if (isNaN(num) || num <= 0) return null;

    // Convert: amount in fromCurrency -> USD -> toCurrency
    const fromRate = initialRates[fromCurrency] ?? 1;
    const toRate = initialRates[toCurrency] ?? 1;
    const usdAmount = num / fromRate;
    return usdAmount * toRate;
  }, [amount, fromCurrency, toCurrency, initialRates]);

  const exchangeRate = useMemo(() => {
    const fromRate = initialRates[fromCurrency] ?? 1;
    const toRate = initialRates[toCurrency] ?? 1;
    return toRate / fromRate;
  }, [fromCurrency, toCurrency, initialRates]);

  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleString();
    } catch {
      return iso;
    }
  };

  const selectStyle: React.CSSProperties = {
    padding: "0.75rem 1rem",
    borderRadius: "0.5rem",
    border: "1px solid var(--border)",
    backgroundColor: "var(--surface)",
    color: "var(--text)",
    fontSize: "0.9375rem",
    minHeight: "44px",
    width: "100%",
  };

  return (
    <div>
      {/* Calculator */}
      <div
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "0.75rem",
          padding: "2rem",
          maxWidth: "640px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          {/* Amount */}
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--muted)", marginBottom: "0.5rem" }}>
              {t("amount")}
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="any"
              style={{
                ...selectStyle,
                fontSize: "1.25rem",
                fontWeight: 600,
              }}
            />
          </div>

          {/* From */}
          <div>
            <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--muted)", marginBottom: "0.5rem" }}>
              {t("from")}
            </label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              style={selectStyle}
            >
              <optgroup label={t("popular")}>
                {POPULAR_CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c} — {currencyNames[c] ?? c}
                  </option>
                ))}
              </optgroup>
              <optgroup label={t("allCurrencies")}>
                {allCurrencies
                  .filter((c) => !POPULAR_CURRENCIES.includes(c))
                  .map((c) => (
                    <option key={c} value={c}>
                      {c} — {currencyNames[c] ?? c}
                    </option>
                  ))}
              </optgroup>
            </select>
          </div>

          {/* To */}
          <div>
            <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--muted)", marginBottom: "0.5rem" }}>
              {t("to")}
            </label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              style={selectStyle}
            >
              <optgroup label={t("popular")}>
                {POPULAR_CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c} — {currencyNames[c] ?? c}
                  </option>
                ))}
              </optgroup>
              <optgroup label={t("allCurrencies")}>
                {allCurrencies
                  .filter((c) => !POPULAR_CURRENCIES.includes(c))
                  .map((c) => (
                    <option key={c} value={c}>
                      {c} — {currencyNames[c] ?? c}
                    </option>
                  ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* Swap button */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5rem" }}>
          <button
            onClick={swap}
            aria-label={t("swap")}
            style={{
              padding: "0.5rem 1.5rem",
              borderRadius: "0.5rem",
              border: "1px solid var(--border)",
              backgroundColor: "var(--surface2)",
              color: "var(--text)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: 500,
              minHeight: "44px",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 16V4m0 0L3 8m4-4l4 4"/>
              <path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
            </svg>
            {t("swap")}
          </button>
        </div>

        {/* Result */}
        {result !== null && (
          <div
            style={{
              backgroundColor: "var(--surface2)",
              borderRadius: "0.75rem",
              padding: "1.5rem",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
              {t("result")}
            </div>
            <div style={{ fontSize: "2.25rem", fontWeight: 800, color: "var(--accent2)" }}>
              {result.toLocaleString(undefined, { maximumFractionDigits: 4 })} {toCurrency}
            </div>
            <div style={{ fontSize: "0.875rem", color: "var(--muted)", marginTop: "0.75rem" }}>
              {t("rate")}: 1 {fromCurrency} = {exchangeRate.toFixed(6)} {toCurrency}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.5rem" }}>
              {t("lastUpdated")}: {formatDate(lastUpdated)}
            </div>
          </div>
        )}
      </div>

      {/* Popular rates grid */}
      <div style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "1rem" }}>
          {t("popular")}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "0.75rem" }}>
          {POPULAR_CURRENCIES.filter((c) => c !== fromCurrency).map((currency) => {
            const fromRate = initialRates[fromCurrency] ?? 1;
            const toRate = initialRates[currency] ?? 1;
            const rate = toRate / fromRate;
            return (
              <button
                key={currency}
                onClick={() => setToCurrency(currency)}
                style={{
                  backgroundColor: toCurrency === currency ? "rgba(245,158,11,0.1)" : "var(--surface)",
                  border: `1px solid ${toCurrency === currency ? "var(--accent2)" : "var(--border)"}`,
                  borderRadius: "0.5rem",
                  padding: "0.875rem",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "border-color 0.15s, background-color 0.15s",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "0.9375rem", color: "var(--text)" }}>{currency}</div>
                <div style={{ fontSize: "0.8125rem", color: "var(--muted)", marginTop: "0.25rem" }}>
                  {currencyNames[currency] ?? currency}
                </div>
                <div style={{ fontWeight: 600, color: "var(--accent2)", marginTop: "0.25rem", fontSize: "0.875rem" }}>
                  {rate.toFixed(4)}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
