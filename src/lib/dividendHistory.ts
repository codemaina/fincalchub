export interface DividendHistoryItem {
  date: string;
  amount: number;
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
