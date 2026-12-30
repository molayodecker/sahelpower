export async function POST(request: Request) {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return Response.json({ ok: false }, { status: 503 });
  const data = await request.json().catch(() => null);
  const { name, email, interest, details } = data ?? {};
  if (
    ![name, email, details].every(
      (v) => typeof v === "string" && v.trim() && v.length <= 1000,
    ) ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !["drivers", "fleet", "businesses"].includes(interest)
  ) {
    return Response.json({ ok: false }, { status: 400 });
  }
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, interest, details }),
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  }).catch(() => null);
  return response?.ok
    ? Response.json({ ok: true })
    : Response.json({ ok: false }, { status: 502 });
}
