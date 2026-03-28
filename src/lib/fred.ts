export interface FredObservation {
  date: string;
  value: string;
}

export interface FredSeriesData {
  id: string;
  title: string;
  observations: FredObservation[];
  latestValue: number | null;
  previousValue: number | null;
  change: number | null;
}

const FRED_BASE = "https://api.stlouisfed.org/fred";

async function fetchFredSeries(
  seriesId: string,
  limit = 24
): Promise<FredObservation[]> {
  const apiKey = process.env.FRED_API_KEY;
  if (!apiKey) {
    return getMockData(seriesId);
  }

  try {
    const url = `${FRED_BASE}/series/observations?series_id=${seriesId}&api_key=${apiKey}&file_type=json&sort_order=desc&limit=${limit}`;
    const res = await fetch(url, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("FRED API error");
    const data = await res.json();
    return (data.observations as FredObservation[])
      .filter((o) => o.value !== ".")
      .reverse();
  } catch {
    return getMockData(seriesId);
  }
}

function getMockData(seriesId: string): FredObservation[] {
  const mockValues: Record<string, number[]> = {
    GDPC1: [2.1, 2.3, 1.9, 2.5, 2.8, 3.1, 2.6, 2.4, 2.9, 3.2, 2.7, 2.5],
    CPIAUCSL: [3.2, 3.4, 3.1, 2.9, 3.0, 3.3, 3.5, 3.2, 2.8, 2.9, 3.1, 2.7],
    FEDFUNDS: [5.25, 5.25, 5.25, 5.5, 5.5, 5.5, 5.5, 5.25, 5.0, 4.75, 4.5, 4.25],
    UNRATE: [3.7, 3.8, 3.9, 3.7, 3.6, 3.8, 4.0, 4.1, 3.9, 3.8, 4.0, 4.1],
  };

  const values = mockValues[seriesId] ?? Array(12).fill(2.5);
  const now = new Date();
  return values.map((value, i) => {
    const date = new Date(now);
    date.setMonth(date.getMonth() - (values.length - 1 - i));
    return {
      date: date.toISOString().split("T")[0],
      value: String(value),
    };
  });
}

export async function getEconomicIndicators() {
  const [gdpObs, cpiObs, fedObs, unempObs] = await Promise.all([
    fetchFredSeries("GDPC1", 20),
    fetchFredSeries("CPIAUCSL", 24),
    fetchFredSeries("FEDFUNDS", 24),
    fetchFredSeries("UNRATE", 24),
  ]);

  const toSeriesData = (obs: FredObservation[]): Omit<FredSeriesData, "id" | "title"> => {
    const valid = obs.filter((o) => o.value !== ".");
    const latest = valid[valid.length - 1];
    const prev = valid[valid.length - 2];
    const latestValue = latest ? parseFloat(latest.value) : null;
    const previousValue = prev ? parseFloat(prev.value) : null;
    const change =
      latestValue !== null && previousValue !== null
        ? parseFloat((latestValue - previousValue).toFixed(2))
        : null;
    return { observations: valid, latestValue, previousValue, change };
  };

  return {
    gdp: { id: "GDPC1", title: "Real GDP", ...toSeriesData(gdpObs) },
    cpi: { id: "CPIAUCSL", title: "CPI", ...toSeriesData(cpiObs) },
    fed: { id: "FEDFUNDS", title: "Federal Funds Rate", ...toSeriesData(fedObs) },
    unemployment: { id: "UNRATE", title: "Unemployment Rate", ...toSeriesData(unempObs) },
  };
}
