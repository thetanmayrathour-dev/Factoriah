// Server-side proxy for the REST Countries API.
// The browser calls /api/countries; this function adds the API token, so the
// token never ships in the client bundle and the API key's browser-origin
// restrictions don't apply.

const UPSTREAM_URL = "https://api.restcountries.com/countries/v5";
const MAX_LIMIT = 250;

const jsonError = (status: number, message: string) =>
  Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });

export default async (req: Request) => {
  const token = process.env.REST_COUNTRIES_TOKEN || process.env.VITE_REST_COUNTRIES_TOKEN;
  if (!token) {
    console.error("REST Countries token is not configured");
    return jsonError(500, "Country service is not configured.");
  }

  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "a").trim().slice(0, 100) || "a";
  const requestedLimit = Number.parseInt(url.searchParams.get("limit") ?? "100", 10);
  const limit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(requestedLimit, 1), MAX_LIMIT)
    : 100;

  const upstream = new URL(UPSTREAM_URL);
  upstream.searchParams.set("q", q);
  upstream.searchParams.set("limit", String(limit));

  let res: Response;
  try {
    res = await fetch(upstream, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });
  } catch (err) {
    console.error("REST Countries request failed:", err);
    return jsonError(502, "Could not reach the country service.");
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error(`REST Countries responded ${res.status}: ${detail.slice(0, 500)}`);
    return jsonError(502, "The country service returned an error.");
  }

  const body = await res.text();
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      // Cache at Netlify's edge so repeat visits don't spend API quota.
      "Netlify-CDN-Cache-Control": "public, durable, max-age=3600, stale-while-revalidate=86400",
    },
  });
};

export const config = {
  path: "/api/countries",
  method: "GET",
};
