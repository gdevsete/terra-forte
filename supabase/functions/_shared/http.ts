const configuredOrigins = [
  Deno.env.get("SITE_URL"),
  ...(Deno.env.get("ADDITIONAL_ALLOWED_ORIGINS") ?? "").split(","),
]
  .map((origin) => origin?.trim().replace(/\/+$/, ""))
  .filter((origin): origin is string => Boolean(origin));

export function corsResponse(request: Request): Response | null {
  const origin = request.headers.get("origin");
  if (origin && !configuredOrigins.includes(origin.replace(/\/+$/, ""))) {
    return Response.json(
      { success: false, message: "Origem não autorizada." },
      { status: 403 },
    );
  }

  const headers = new Headers({
    "Access-Control-Allow-Headers":
      "authorization, apikey, x-client-info, content-type",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Vary": "Origin",
  });
  if (origin) headers.set("Access-Control-Allow-Origin", origin);

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  return null;
}

export function jsonResponse(
  request: Request,
  body: Record<string, unknown>,
  status = 200,
): Response {
  const origin = request.headers.get("origin");
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Vary": "Origin",
  });
  if (origin && configuredOrigins.includes(origin.replace(/\/+$/, ""))) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set(
      "Access-Control-Allow-Headers",
      "authorization, apikey, x-client-info, content-type",
    );
    headers.set("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS");
  }
  return new Response(JSON.stringify(body), { status, headers });
}
