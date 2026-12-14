import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONTACT_FIELDS, validateContactField } from "@/lib/contact-validation";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 16 * 1024;
const requestsByIp = new Map<string, number[]>();
type ContactPayload = {
  fullName?: unknown;
  email?: unknown;
  company?: unknown;
  phone?: unknown;
  teamSize?: unknown;
  need?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown;
};

type ContactValue = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  teamSize: string;
  need: string;
  message: string;
};

type ValidationResult =
  | { success: false; error: string }
  | { success: true; value: ContactValue };

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;",
};

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

function buildContactEmailHtml(value: ContactValue): string {
  const rows = [
    ["Name", value.fullName],
    ["Email", value.email],
    ["Company", value.company || "Not provided"],
    ["Phone", value.phone || "Not provided"],
    ["Team size", value.teamSize],
  ]
    .map(
      ([label, detail]) => `
        <tr>
          <td style="padding:12px 16px;width:34%;border-bottom:1px solid #e3ebe3;color:#4d5f54;font-size:13px;">${label}</td>
          <td style="padding:12px 16px;border-bottom:1px solid #e3ebe3;color:#0b2a1a;font-size:13px;font-weight:600;">${escapeHtml(detail)}</td>
        </tr>`,
    )
    .join("");

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#f1f5ee;font-family:Arial,Helvetica,sans-serif;color:#0b2a1a;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">New ${escapeHtml(value.need)} request from ${escapeHtml(value.fullName)}.</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5ee;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:640px;border-collapse:separate;border-spacing:0;">
            <tr>
              <td style="padding:28px 32px;background-color:#0b2a1a;border-radius:12px 12px 0 0;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td width="38" height="38" align="center" valign="middle" style="width:38px;height:38px;border-radius:10px;background-color:#3fbf5a;color:#0b2a1a;font-size:15px;font-weight:700;">CC</td>
                    <td style="padding-left:11px;color:#ffffff;font-size:14px;font-weight:700;letter-spacing:-0.2px;">Command Center</td>
                  </tr>
                </table>
                <p style="margin:28px 0 8px;color:#9adaaa;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">Website inquiry</p>
                <h1 style="margin:0;color:#ffffff;font-size:28px;line-height:1.2;letter-spacing:-0.7px;">New contact request</h1>
                <p style="margin:10px 0 0;color:#d4dfd6;font-size:14px;line-height:1.6;">A team has reached out through your landing page.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px 32px;background-color:#ffffff;border:1px solid #c9d7ca;border-top:0;border-radius:0 0 12px 12px;">
                <p style="margin:0 0 8px;color:#4d5f54;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Request type</p>
                <p style="display:inline-block;margin:0 0 22px;padding:8px 12px;border-radius:999px;background-color:#d6f4dc;color:#15733a;font-size:12px;font-weight:700;">${escapeHtml(value.need)}</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;background-color:#f8faf7;">
                  ${rows}
                </table>
                <p style="margin:24px 0 9px;color:#4d5f54;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Message</p>
                <div style="padding:16px;border:1px solid #c9d7ca;border-radius:8px;background-color:#f1f5ee;color:#0b2a1a;font-size:14px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;">${escapeHtml(value.message)}</div>
                <p style="margin:22px 0 0;color:#4d5f54;font-size:12px;line-height:1.6;">Reply to this email to get back to ${escapeHtml(value.fullName)}.</p>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:18px 12px;color:#68786d;font-size:11px;line-height:1.6;">Sent securely from the Command Center website.</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function syncCrmLead(value: ContactValue): Promise<void> {
  const endpoint = process.env.CRM_API_URL?.trim();
  if (!endpoint) {
    console.warn("[contact] CRM_API_URL is not set; lead was emailed but not synced.");
    return;
  }

  const apiKey = process.env.CRM_API_KEY?.trim();
  const apiKeyHeader = process.env.CRM_API_KEY_HEADER?.trim() || "x-api-key";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  const headers = new Headers({ "Content-Type": "application/json" });
  if (apiKey) headers.set(apiKeyHeader, apiKey);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        fullName: value.fullName,
        email: value.email,
        company: value.company,
        phone: value.phone,
        teamSize: value.teamSize,
        need: value.need,
        message: value.message,
        source: "Command Center website",
      }),
      signal: controller.signal,
      redirect: "error",
    });

    if (!response.ok) {
      console.error(`[contact] CRM API returned HTTP ${response.status}; lead was emailed but not synced.`);
    }
  } catch (error) {
    console.error(
      "[contact] CRM sync failed; lead was emailed but not synced.",
      error instanceof Error ? error.message : "Unknown CRM API error",
    );
  } finally {
    clearTimeout(timeout);
  }
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

function limitForIp(ip: string, now: number): boolean {
  const recent = (requestsByIp.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    requestsByIp.set(ip, recent);
    return false;
  }
  recent.push(now);
  requestsByIp.set(ip, recent);
  if (requestsByIp.size > 10000) {
    requestsByIp.forEach((timestamps, key) => {
      const valid = timestamps.filter((timestamp) => now - timestamp < WINDOW_MS);
      if (valid.length) requestsByIp.set(key, valid);
      else requestsByIp.delete(key);
    });
  }
  return true;
}

async function readLimitedBody(request: NextRequest): Promise<string | null> {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function validate(payload: ContactPayload): ValidationResult {
  const fullName = cleanText(payload.fullName);
  const email = cleanText(payload.email);
  const company = cleanText(payload.company);
  const phone = cleanText(payload.phone);
  const teamSize = cleanText(payload.teamSize);
  const need = cleanText(payload.need);
  const message = cleanText(payload.message);

  for (const field of CONTACT_FIELDS) {
    const rawValue = field === "consent" ? payload.consent : cleanText(payload[field]);
    const error = validateContactField(field, rawValue);
    if (error) return { success: false, error };
  }

  return { success: true, value: { fullName, email, company, phone, teamSize, need, message } };
}

export async function POST(request: NextRequest) {
  const rawBody = await readLimitedBody(request);
  if (rawBody === null) return jsonError("Request body is too large.", 413);

  let payload: ContactPayload;
  try {
    payload = JSON.parse(rawBody) as ContactPayload;
  } catch {
    return jsonError("Send a valid JSON request.", 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonError("Send a valid contact request.", 400);
  }
  if (cleanText(payload.website)) return NextResponse.json({ ok: true });

  const checked = validate(payload);
  if (!checked.success) return jsonError(checked.error, 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!limitForIp(ip, Date.now())) {
    return jsonError("Too many requests. Please try again in a few minutes.", 429);
  }

  const { CONTACT_TO_EMAIL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  const port = Number(SMTP_PORT);
  const missingSettings = [
    ["CONTACT_TO_EMAIL", CONTACT_TO_EMAIL],
    ["SMTP_HOST", SMTP_HOST],
    ["SMTP_USER", SMTP_USER],
    ["SMTP_PASS", SMTP_PASS],
    ["SMTP_FROM", SMTP_FROM],
  ].filter(([, value]) => !value).map(([name]) => name);
  const invalidPort = !Number.isInteger(port) || port <= 0;
  if (missingSettings.length || invalidPort) {
    console.error("[contact] SMTP configuration is missing or invalid.", {
      missingSettings,
      invalidPort,
    });
    const message = process.env.NODE_ENV === "development"
      ? "Email is not configured. Set the SMTP values in .env.local and restart the dev server."
      : "Your request could not be sent right now. Please try again later.";
    return jsonError(message, 503);
  }

  const { value } = checked;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    const text = [
      `Name: ${value.fullName}`,
      `Email: ${value.email}`,
      `Company: ${value.company || "Not provided"}`,
      `Phone: ${value.phone || "Not provided"}`,
      `Team size: ${value.teamSize}`,
      `Request: ${value.need}`,
      "",
      "Message:",
      value.message,
    ].join("\n");

    await transporter.sendMail({
      from: SMTP_FROM,
      to: CONTACT_TO_EMAIL,
      replyTo: value.email,
      subject: `Command Center request: ${value.need}`,
      text,
      html: buildContactEmailHtml(value),
    });
  } catch (error) {
    console.error(
      "[contact] Email delivery failed.",
      error instanceof Error ? error.message : "Unknown SMTP error",
    );
    return jsonError("Your request could not be sent right now. Please try again later.", 503);
  }

  await syncCrmLead(value);

  return NextResponse.json({ ok: true });
}
