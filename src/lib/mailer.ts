import "server-only";
import nodemailer from "nodemailer";
import type { EnquiryInput } from "./enquiry-schema";
import { planLabels } from "@/data/content";

const env = (k: string) => (process.env[k] ?? "").trim();

export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "send_failed" };

export function isMailConfigured() {
  if (!env("ENQUIRY_TO_EMAIL")) return false;
  if (env("RESEND_API_KEY") && env("RESEND_FROM")) return true;
  return Boolean(env("SMTP_HOST") && env("SMTP_USER") && env("SMTP_PASS"));
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function buildMessage(data: EnquiryInput, meta: { ip: string; userAgent: string }) {
  const rows: [string, string][] = [
    ["Full name", data.fullName],
    ["Business", data.businessName],
    ["Email", data.email],
    ["WhatsApp", data.whatsapp],
    ["Website", data.website || "-"],
    ["Location", data.location],
    ["Package", planLabels[data.plan]],
    ["Message", data.message],
  ];
  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\n---\nSubmitted: ${new Date().toISOString()}\nIP: ${meta.ip}\nUser agent: ${meta.userAgent}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#0f172a">
<h2 style="margin:0 0 12px">New SEO enquiry</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="vertical-align:top;color:#64748b;white-space:nowrap"><strong>${k}</strong></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="color:#94a3b8;font-size:12px;margin-top:16px">Submitted ${new Date().toISOString()} · IP ${escapeHtml(meta.ip)}</p></div>`;
  const subject = `New SEO enquiry: ${data.businessName} (${planLabels[data.plan].split(" - ")[0]})`;
  return { subject, text, html };
}

export async function deliverEnquiry(data: EnquiryInput, meta: { ip: string; userAgent: string }): Promise<DeliveryResult> {
  if (!isMailConfigured()) return { ok: false, reason: "not_configured" };
  const { subject, text, html } = buildMessage(data, meta);
  const to = env("ENQUIRY_TO_EMAIL");

  try {
    if (env("RESEND_API_KEY") && env("RESEND_FROM")) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: env("RESEND_FROM"), to: [to], reply_to: data.email, subject, text, html }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) {
        console.error("Resend error", res.status, await res.text().catch(() => ""));
        return { ok: false, reason: "send_failed" };
      }
      return { ok: true };
    }

    const port = Number(env("SMTP_PORT") || 465);
    const transporter = nodemailer.createTransport({
      host: env("SMTP_HOST"),
      port,
      secure: port === 465,
      auth: { user: env("SMTP_USER"), pass: env("SMTP_PASS") },
      connectionTimeout: 10_000,
    });
    await transporter.sendMail({
      from: env("SMTP_FROM") || env("SMTP_USER"),
      to,
      replyTo: data.email,
      subject,
      text,
      html,
    });
    return { ok: true };
  } catch (err) {
    console.error("Enquiry delivery failed", err);
    return { ok: false, reason: "send_failed" };
  }
}
