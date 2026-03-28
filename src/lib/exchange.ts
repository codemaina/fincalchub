export interface ExchangeRates {
  base: string;
  rates: Record<string, number>;
  lastUpdated: string;
}

export const POPULAR_CURRENCIES = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "CNY", "INR", "MXN"];

export const CURRENCY_NAMES: Record<string, string> = {
  USD: "US Dollar",
  EUR: "Euro",
  GBP: "British Pound",
  JPY: "Japanese Yen",
  CAD: "Canadian Dollar",
  AUD: "Australian Dollar",
  CHF: "Swiss Franc",
  CNY: "Chinese Yuan",
  INR: "Indian Rupee",
  MXN: "Mexican Peso",
  BRL: "Brazilian Real",
  KRW: "South Korean Won",
  SGD: "Singapore Dollar",
  HKD: "Hong Kong Dollar",
  NOK: "Norwegian Krone",
  SEK: "Swedish Krona",
  DKK: "Danish Krone",
  NZD: "New Zealand Dollar",
  ZAR: "South African Rand",
  RUB: "Russian Ruble",
  TRY: "Turkish Lira",
  SAR: "Saudi Riyal",
  AED: "UAE Dirham",
  THB: "Thai Baht",
  IDR: "Indonesian Rupiah",
  MYR: "Malaysian Ringgit",
  PHP: "Philippine Peso",
  PKR: "Pakistani Rupee",
  EGP: "Egyptian Pound",
  NGN: "Nigerian Naira",
  CZK: "Czech Koruna",
  HUF: "Hungarian Forint",
  PLN: "Polish Zloty",
  RON: "Romanian Leu",
  ILS: "Israeli Shekel",
  CLP: "Chilean Peso",
  COP: "Colombian Peso",
  PEN: "Peruvian Sol",
  ARS: "Argentine Peso",
  VND: "Vietnamese Dong",
  BDT: "Bangladeshi Taka",
  UAH: "Ukrainian Hryvnia",
  KWD: "Kuwaiti Dinar",
  QAR: "Qatari Riyal",
  OMR: "Omani Rial",
  BHD: "Bahraini Dinar",
  JOD: "Jordanian Dinar",
  MAD: "Moroccan Dirham",
  TWD: "Taiwan Dollar",
};

const MOCK_RATES: Record<string, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.5, CAD: 1.36, AUD: 1.53, CHF: 0.88,
  CNY: 7.24, INR: 83.1, MXN: 17.2, BRL: 4.97, KRW: 1325, SGD: 1.34, HKD: 7.82,
  NOK: 10.6, SEK: 10.4, DKK: 6.87, NZD: 1.63, ZAR: 18.6, TRY: 30.8,
  SAR: 3.75, AED: 3.67, THB: 35.2, IDR: 15600, MYR: 4.73, PHP: 55.8,
  PKR: 278, EGP: 30.9, NGN: 770, CZK: 22.9, HUF: 355, PLN: 4.04,
  RON: 4.57, ILS: 3.68, CLP: 920, COP: 3950, PEN: 3.72, ARS: 350,
  VND: 24300, BDT: 110, KWD: 0.308, QAR: 3.64, OMR: 0.385, BHD: 0.377,
  JOD: 0.709, MAD: 10.1, TWD: 31.8, UAH: 37.1, RUB: 92.5,
};

export async function getExchangeRates(base = "USD"): Promise<ExchangeRates> {
  const apiKey = process.env.EXCHANGE_RATE_API_KEY;

  if (!apiKey) {
    const baseRate = MOCK_RATES[base] ?? 1;
    const rates: Record<string, number> = {};
    for (const [currency, rate] of Object.entries(MOCK_RATES)) {
      rates[currency] = parseFloat((rate / baseRate).toFixed(6));
    }
    return {
      base,
      rates,
      lastUpdated: new Date().toISOString(),
    };
  }

  try {
    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${base}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error("Exchange rate API error");
    const data = await res.json();
    return {
      base,
      rates: data.conversion_rates,
      lastUpdated: new Date(data.time_last_update_unix * 1000).toISOString(),
    };
  } catch {
    const baseRate = MOCK_RATES[base] ?? 1;
    const rates: Record<string, number> = {};
    for (const [currency, rate] of Object.entries(MOCK_RATES)) {
      rates[currency] = parseFloat((rate / baseRate).toFixed(6));
    }
    return { base, rates, lastUpdated: new Date().toISOString() };
  }
}
