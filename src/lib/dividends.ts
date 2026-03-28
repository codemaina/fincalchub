export interface DividendStock {
  ticker: string;
  company: string;
  price: number;
  dividendYield: number;
  frequency: string;
  lastDividend: number;
  exDate: string | null;
  payDate: string | null;
}

export interface DividendHistoryItem {
  date: string;
  amount: number;
}

const MOCK_STOCKS: DividendStock[] = [
  { ticker: "AAPL", company: "Apple Inc.", price: 189.5, dividendYield: 0.52, frequency: "Quarterly", lastDividend: 0.24, exDate: "2024-02-09", payDate: "2024-02-15" },
  { ticker: "JNJ", company: "Johnson & Johnson", price: 158.3, dividendYield: 3.01, frequency: "Quarterly", lastDividend: 1.19, exDate: "2024-02-19", payDate: "2024-03-05" },
  { ticker: "KO", company: "The Coca-Cola Company", price: 59.8, dividendYield: 3.18, frequency: "Quarterly", lastDividend: 0.485, exDate: "2024-03-14", payDate: "2024-04-01" },
  { ticker: "PG", company: "Procter & Gamble", price: 162.4, dividendYield: 2.35, frequency: "Quarterly", lastDividend: 0.9407, exDate: "2024-01-18", payDate: "2024-02-15" },
  { ticker: "MCD", company: "McDonald's Corp.", price: 296.2, dividendYield: 2.25, frequency: "Quarterly", lastDividend: 1.67, exDate: "2024-02-29", payDate: "2024-03-15" },
  { ticker: "T", company: "AT&T Inc.", price: 17.2, dividendYield: 6.4, frequency: "Quarterly", lastDividend: 0.2775, exDate: "2024-01-09", payDate: "2024-02-01" },
  { ticker: "VZ", company: "Verizon Communications", price: 38.5, dividendYield: 6.8, frequency: "Quarterly", lastDividend: 0.665, exDate: "2024-01-09", payDate: "2024-02-01" },
  { ticker: "XOM", company: "Exxon Mobil Corp.", price: 102.3, dividendYield: 3.6, frequency: "Quarterly", lastDividend: 0.91, exDate: "2024-02-13", payDate: "2024-03-11" },
];

export async function getDividendData(ticker: string): Promise<DividendStock | null> {
  try {
    // yahoo-finance2 is server-side only
    const yahooFinance = (await import("yahoo-finance2")).default;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const quote: any = await yahooFinance.quote(ticker.toUpperCase());

    if (!quote) return null;

    const dividendYield = quote.trailingAnnualDividendYield
      ? parseFloat((quote.trailingAnnualDividendYield * 100).toFixed(2))
      : 0;

    return {
      ticker: ticker.toUpperCase(),
      company: quote.longName ?? quote.shortName ?? ticker.toUpperCase(),
      price: quote.regularMarketPrice ?? 0,
      dividendYield,
      frequency: "Quarterly",
      lastDividend: quote.trailingAnnualDividendRate ?? 0,
      exDate: null,
      payDate: null,
    };
  } catch {
    const mock = MOCK_STOCKS.find(
      (s) => s.ticker === ticker.toUpperCase()
    );
    return mock ?? null;
  }
}

export async function getPopularDividendStocks(): Promise<DividendStock[]> {
  return MOCK_STOCKS;
}

export function getMockDividendHistory(ticker: string): DividendHistoryItem[] {
  const base = ticker === "JNJ" ? 1.19 : ticker === "KO" ? 0.485 : 0.24;
  const now = new Date();
  return Array.from({ length: 8 }, (_, i) => {
    const d = new Date(now);
    d.setMonth(d.getMonth() - i * 3);
    return {
      date: d.toISOString().split("T")[0],
      amount: parseFloat((base * (1 + (7 - i) * 0.01)).toFixed(4)),
    };
  }).reverse();
}
