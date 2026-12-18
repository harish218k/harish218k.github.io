import { NextResponse, type NextRequest } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";
import { rateLimit } from "@/lib/rate-limit";
import { deliverEnquiry } from "@/lib/mailer";
import { verifyTurnstile } from "@/lib/turnstile";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FILL_MS = 3000;
const MAX_BODY_BYTES = 16_000;

function json(status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // some privacy browsers omit Origin on same-origin POSTs
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json(403, { ok: false, error: "Invalid request origin." });
  if (!req.headers.get("content-type")?.includes("application/json"))
    return json(415, { ok: false, error: "Unsupported content type." });

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Your message is too long." });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  const limited = rateLimit(`enquiry:${ip}`);
  if (!limited.ok)
    return json(
      429,
      { ok: false, error: "Too many enquiries from your network. Please try again a little later or contact me on WhatsApp." },
      { "Retry-After": String(limited.retryAfter) },
    );

  // Honeypot: real visitors never see or fill this field.
  // Time trap: bots usually submit instantly.
  const startedAt = Number(body.startedAt);
  const tooFast = !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS;
  if ((typeof body.company_url === "string" && body.company_url.length > 0) || tooFast) {
    return json(400, { ok: false, error: "Your submission could not be verified. Please try again." });
  }

  if (!(await verifyTurnstile(typeof body.turnstileToken === "string" ? body.turnstileToken : undefined, ip))) {
    return json(400, { ok: false, error: "Spam check failed. Please complete the verification and try again." });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return json(422, { ok: false, error: "Please correct the highlighted fields.", fieldErrors });
  }

  const result = await deliverEnquiry(parsed.data, { ip, userAgent: req.headers.get("user-agent") ?? "" });

  if (!result.ok) {
    const alt = [siteConfig.whatsapp && "WhatsApp", siteConfig.email && "email"].filter(Boolean).join(" or ");
    const fallback = alt ? ` Please contact me directly on ${alt} instead.` : " Please try again later.";
    return json(result.reason === "not_configured" ? 503 : 502, {
      ok: false,
      error:
        result.reason === "not_configured"
          ? `Online enquiries are temporarily unavailable.${fallback}`
          : `Sorry, your enquiry could not be sent right now.${fallback}`,
    });
  }

  return json(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, error: "Method not allowed." }, { Allow: "POST" });
}
