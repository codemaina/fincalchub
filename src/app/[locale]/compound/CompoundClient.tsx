"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";

const ResponsiveContainer = dynamic(
  () => import("recharts").then((m) => m.ResponsiveContainer),
  { ssr: false }
);
const AreaChart = dynamic(
  () => import("recharts").then((m) => m.AreaChart),
  { ssr: false }
);
const Area = dynamic(() => import("recharts").then((m) => m.Area), { ssr: false });
const XAxis = dynamic(() => import("recharts").then((m) => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then((m) => m.YAxis), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then((m) => m.Tooltip), { ssr: false });
const CartesianGrid = dynamic(
  () => import("recharts").then((m) => m.CartesianGrid),
  { ssr: false }
);
const Legend = dynamic(() => import("recharts").then((m) => m.Legend), { ssr: false });

const FREQUENCIES: Record<string, number> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  daily: 365,
};

interface YearData {
  year: number;
  balance: number;
  principal: number;
  interest: number;
}

function calculateCompound(
  principal: number,
  rate: number,
  years: number,
  n: number,
  monthlyContrib: number
): YearData[] {
  const r = rate / 100;
  const data: YearData[] = [];

  for (let y = 1; y <= years; y++) {
    // Balance from principal
    const principalGrowth = principal * Math.pow(1 + r / n, n * y);
    // Balance from monthly contributions
    const monthlyRate = r / 12;
    const months = y * 12;
    const contribGrowth =
      monthlyRate > 0
        ? monthlyContrib * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
        : monthlyContrib * months;

    const balance = principalGrowth + contribGrowth;
    const totalPrincipal = principal + monthlyContrib * months;
    const interest = balance - totalPrincipal;

    data.push({
      year: y,
      balance: parseFloat(balance.toFixed(2)),
      principal: parseFloat(totalPrincipal.toFixed(2)),
      interest: parseFloat(Math.max(0, interest).toFixed(2)),
    });
  }

  return data;
}

function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(2)}`;
}

export default function CompoundClient() {
  const t = useTranslations("compound");

  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("20");
  const [frequency, setFrequency] = useState("monthly");
  const [monthlyContrib, setMonthlyContrib] = useState("200");

  const chartData = useMemo(() => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseInt(years) || 1;
    const n = FREQUENCIES[frequency] ?? 12;
    const mc = parseFloat(monthlyContrib) || 0;
    return calculateCompound(p, r, Math.min(y, 50), n, mc);
  }, [principal, rate, years, frequency, monthlyContrib]);

  const lastYear = chartData[chartData.length - 1];
  const totalMonths = parseInt(years) * 12;
  const totalContributions = (parseFloat(principal) || 0) + (parseFloat(monthlyContrib) || 0) * totalMonths;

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

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
        {/* Inputs */}
        <div
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "0.75rem",
            padding: "1.5rem",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label style={{ display: "block", fontWeight: 500, fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
                {t("principal")}
              </label>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                min="0"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: "block", fontWeight: 500, fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
                {t("rate")}
              </label>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                min="0"
                max="100"
                step="0.1"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: "block", fontWeight: 500, fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
                {t("years")}
              </label>
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                min="1"
                max="50"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: "block", fontWeight: 500, fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
                {t("frequency")}
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                style={inputStyle}
              >
                {Object.keys(FREQUENCIES).map((f) => (
                  <option key={f} value={f}>
                    {t(`frequencies.${f}`)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontWeight: 500, fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
                {t("contributions")}
              </label>
              <input
                type="number"
                value={monthlyContrib}
                onChange={(e) => setMonthlyContrib(e.target.value)}
                min="0"
                style={inputStyle}
              />
            </div>
          </div>
        </div>

        {/* Results */}
        {lastYear && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              { label: t("result.finalAmount"), value: formatCurrency(lastYear.balance), highlight: true },
              { label: t("result.totalInterest"), value: formatCurrency(lastYear.interest), highlight: false },
              { label: t("result.totalContributions"), value: formatCurrency(totalContributions), highlight: false },
              { label: t("result.initialInvestment"), value: formatCurrency(parseFloat(principal) || 0), highlight: false },
            ].map(({ label, value, highlight }) => (
              <div
                key={label}
                style={{
                  backgroundColor: highlight ? "var(--accent)" : "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "0.75rem",
                  padding: "1.25rem",
                }}
              >
                <div style={{ fontSize: "0.8125rem", color: highlight ? "rgba(255,255,255,0.7)" : "var(--muted)", marginBottom: "0.25rem" }}>
                  {label}
                </div>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, color: highlight ? "#fff" : "var(--accent2)" }}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chart */}
      <div
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "0.75rem",
          padding: "1.5rem",
          marginTop: "1.5rem",
        }}
      >
        <h3 style={{ fontWeight: 600, marginBottom: "1.25rem" }}>{t("chart.title")}</h3>
        <div style={{ width: "100%", height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="principalGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1e3a5f" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#1e3a5f" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="interestGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 11, fill: "var(--muted)" }}
                tickLine={false}
                tickFormatter={(v) => `${t("chart.year")} ${v}`}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "var(--muted)" }}
                tickLine={false}
                tickFormatter={formatCurrency}
                width={70}
              />
              <Tooltip
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any, name: any) => [
                  formatCurrency(Number(value ?? 0)),
                  String(name) === "principal" ? t("chart.principal") : t("chart.interest"),
                ]}
                labelFormatter={(label) => `${t("chart.year")} ${label}`}
                contentStyle={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "0.5rem",
                  fontSize: "0.8125rem",
                }}
              />
              <Legend
                formatter={(value) =>
                  value === "principal" ? t("chart.principal") : t("chart.interest")
                }
              />
              <Area
                type="monotone"
                dataKey="principal"
                stackId="1"
                stroke="#1e3a5f"
                fill="url(#principalGrad)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="interest"
                stackId="1"
                stroke="#f59e0b"
                fill="url(#interestGrad)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
