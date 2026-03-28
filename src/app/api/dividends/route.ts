import { NextRequest, NextResponse } from "next/server";
import { getDividendData } from "@/lib/dividends";

export async function GET(request: NextRequest) {
  const ticker = request.nextUrl.searchParams.get("ticker");
  if (!ticker) {
    return NextResponse.json(null, { status: 400 });
  }

  const data = await getDividendData(ticker);
  if (!data) {
    return NextResponse.json(null, { status: 404 });
  }

  return NextResponse.json(data, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
