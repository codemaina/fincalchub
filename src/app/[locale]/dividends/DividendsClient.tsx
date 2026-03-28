"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import type { DividendStock } from "@/lib/dividends";
import { getMockDividendHistory } from "@/lib/dividendHistory";

const ResponsiveContainer = dynamic(
  () => import("recharts").then((m) => m.ResponsiveContainer),
  { ssr: false }
);
const BarChart = dynamic(
  () => import("recharts").then((m) => m.BarChart),
  { ssr: false }
);
const Bar = dynamic(() => import("recharts").then((m) => m.Bar), { ssr: false });
const XAxis = dynamic(() => import("recharts").then((m) => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then((m) => m.YAxis), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then((m) => m.Tooltip), { ssr: false });
const CartesianGrid = dynamic(
  () => import("recharts").then((m) => m.CartesianGrid),
  { ssr: false }
);

interface DividendsClientProps {
  initialStocks: DividendStock[];
}

export default function DividendsClient({ initialStocks }: DividendsClientProps) {
  const t = useTranslations("dividends");
  const [search, setSearch] = useState("");
  const [stocks, setStocks] = useState<DividendStock[]>(initialStocks);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/dividends?ticker=${encodeURIComponent(search.trim().toUpperCase())}`);
      if (!res.ok) throw new Error("Not found");
      const data = await res.json();
      if (!data) {
        setError(t("noResults"));
      } else {
        setStocks([data, ...stocks.filter((s) => s.ticker !== data.ticker)]);
        setSelectedTicker(data.ticker);
      }
    } catch {
      setError(t("error"));
    } finally {
      setLoading(false);
    }
  };

  const historyData = selectedTicker ? getMockDividendHistory(selectedTicker) : [];

  return (
    <div>
      {/* Search */}
      <form
        onSubmit={handleSearch}
        style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem", flexWrap: "wrap" }}
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value.toUpperCase())}
          placeholder={t("search")}
          style={{
            flex: "1 1 240px",
            padding: "0.75rem 1rem",
            borderRadius: "0.5rem",
            border: "1px solid var(--border)",
            backgroundColor: "var(--surface)",
            color: "var(--text)",
            fontSize: "0.9375rem",
            minHeight: "44px",
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "0.75rem 1.5rem",
            borderRadius: "0.5rem",
            border: "none",
            backgroundColor: "var(--accent)",
            color: "#fff",
            fontWeight: 600,
            fontSize: "0.9375rem",
            minHeight: "44px",
            cursor: "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "..." : t("searchBtn")}
        </button>
      </form>

      {error && (
        <div
          style={{
            color: "#ef4444",
            fontSize: "0.875rem",
            marginBottom: "1rem",
            padding: "0.75rem 1rem",
            backgroundColor: "rgba(239,68,68,0.1)",
            borderRadius: "0.5rem",
          }}
        >
          {error}
        </div>
      )}

      {/* Stocks table */}
      <div
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "0.75rem",
          overflow: "hidden",
          marginBottom: "2rem",
        }}
      >
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--surface2)" }}>
                {[t("ticker"), t("company"), t("price"), t("yield"), t("lastDividend"), t("exDate")].map(
                  (header) => (
                    <th
                      key={header}
                      style={{
                        padding: "0.75rem 1rem",
                        textAlign: "left",
                        fontWeight: 600,
                        color: "var(--muted)",
                        whiteSpace: "nowrap",
                        fontSize: "0.8125rem",
                      }}
                    >
                      {header}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {stocks.map((stock) => (
                <tr
                  key={stock.ticker}
                  onClick={() =>
                    setSelectedTicker(selectedTicker === stock.ticker ? null : stock.ticker)
                  }
                  style={{
                    borderTop: "1px solid var(--border)",
                    cursor: "pointer",
                    backgroundColor:
                      selectedTicker === stock.ticker
                        ? "rgba(245,158,11,0.06)"
                        : "transparent",
                    transition: "background-color 0.15s",
                  }}
                >
                  <td style={{ padding: "0.75rem 1rem", fontWeight: 700, color: "var(--accent2)" }}>
                    {stock.ticker}
                  </td>
                  <td style={{ padding: "0.75rem 1rem", color: "var(--text)", whiteSpace: "nowrap" }}>
                    {stock.company}
                  </td>
                  <td style={{ padding: "0.75rem 1rem", color: "var(--text)" }}>
                    ${stock.price.toFixed(2)}
                  </td>
                  <td style={{ padding: "0.75rem 1rem", color: "#10b981", fontWeight: 600 }}>
                    {stock.dividendYield.toFixed(2)}%
                  </td>
                  <td style={{ padding: "0.75rem 1rem", color: "var(--text)" }}>
                    ${stock.lastDividend.toFixed(4)}
                  </td>
                  <td style={{ padding: "0.75rem 1rem", color: "var(--muted)" }}>
                    {stock.exDate ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dividend history chart */}
      {selectedTicker && historyData.length > 0 && (
        <div
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "0.75rem",
            padding: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1.25rem" }}>
            {t("history.title")} — {selectedTicker}
          </h3>
          <div style={{ width: "100%", height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={historyData}
                margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: "var(--muted)" }}
                  tickLine={false}
                  tickFormatter={(v: string) => v.slice(0, 7)}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "var(--muted)" }}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${v.toFixed(3)}`}
                  width={60}
                />
                <Tooltip
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  formatter={(value: any) => [`$${Number(value ?? 0).toFixed(4)}`, t("history.amount")]}
                  contentStyle={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.5rem",
                    fontSize: "0.8125rem",
                  }}
                />
                <Bar dataKey="amount" fill="var(--accent2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Calendar section */}
      <div
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "0.75rem",
          padding: "1.5rem",
        }}
      >
        <h3 style={{ fontWeight: 600, marginBottom: "0.5rem" }}>{t("calendar.title")}</h3>
        <p
          style={{
            color: "var(--muted)",
            fontSize: "0.875rem",
            marginBottom: "1.25rem",
          }}
        >
          {t("calendar.subtitle")}
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "0.75rem",
          }}
        >
          {stocks.slice(0, 6).map((stock) => (
            <button
              key={stock.ticker}
              onClick={() =>
                setSelectedTicker(selectedTicker === stock.ticker ? null : stock.ticker)
              }
              style={{
                backgroundColor:
                  selectedTicker === stock.ticker
                    ? "rgba(245,158,11,0.1)"
                    : "var(--surface2)",
                border: `1px solid ${
                  selectedTicker === stock.ticker ? "var(--accent2)" : "transparent"
                }`,
                borderRadius: "0.5rem",
                padding: "0.875rem",
                textAlign: "left",
                cursor: "pointer",
                transition: "background-color 0.15s, border-color 0.15s",
              }}
            >
              <div style={{ fontWeight: 700, color: "var(--accent2)" }}>{stock.ticker}</div>
              <div style={{ fontSize: "0.875rem", color: "var(--muted)", marginTop: "0.25rem" }}>
                {stock.company}
              </div>
              <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>
                <span style={{ color: "var(--text)" }}>${stock.lastDividend.toFixed(4)}</span>
                <span style={{ color: "var(--muted)", marginLeft: "0.5rem" }}>
                  {stock.exDate ?? "—"}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
