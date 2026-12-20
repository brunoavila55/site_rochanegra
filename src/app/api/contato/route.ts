import { Resend } from "resend";
import { schema, message } from "@/lib/contact";
import { loja } from "@/content/loja";

const attempts = new Map<string, { until: number; count: number }>();
function exceeded(request: Request) {
  const ip = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
    : "local";
  const key = ip || "unknown",
    now = Date.now();
  for (const [k, v] of attempts) if (v.until <= now) attempts.delete(k);
  const bucket = attempts.get(key) ?? { until: now + 600000, count: 0 };
  if (attempts.size >= 5000 && !attempts.has(key)) return true;
  attempts.set(key, bucket);
  return ++bucket.count > 5;
}
function fail(status: number) {
  return Response.json({ ok: false }, { status });
}
async function readLimited(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0,
    text = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 16384) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return fail(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (exceeded(request)) return fail(429);
  const data = await readLimited(request).catch(() => null);
  if (
    !data ||
    data.website !== "" ||
    typeof data.elapsed !== "number" ||
    data.elapsed < 1800
  )
    return fail(400);
  const result = schema.safeParse(data);
  if (!result.success) return fail(400);
  const key = process.env.RESEND_API_KEY,
    from = process.env.CONTACT_FROM;
  if (!key || !from) return fail(503);
  try {
    const { error, data: sent } = await new Resend(key).emails.send({
      from,
      to: process.env.CONTACT_TO || loja.email,
      replyTo: result.data.email,
      subject: "[Site] " + result.data.assunto,
      text: message(result.data),
    });
    if (error || !sent?.id) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
