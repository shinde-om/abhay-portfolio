import { getIndexQuotes } from "@/lib/markets";

export async function GET() {
  const data = await getIndexQuotes();
  return Response.json(data, {
    status: data.quotes.length ? 200 : 502,
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
