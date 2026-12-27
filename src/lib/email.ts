import nodemailer from "nodemailer";
import { formatUsd, pricing } from "@/config/pricing";
import { site } from "@/config/site";
import type { InquiryRecord } from "@/lib/inquiry";

export type InquiryEmailSummary = {
  eventDate: string;
  eventTown: string;
  packageName: string;
  fulfillmentLabel: string;
  eventType: string;
  estimatedPrice: number | null;
  damageDeposit: number;
  name: string;
  email: string;
};

export type InquiryEmailPayload = {
  id: string;
  inquiry: InquiryRecord;
  summary: InquiryEmailSummary;
  submittedAt: string;
};

const DEFAULT_TO_EMAIL = "sonomalawngames@gmail.com";

function inquiryToEmail(): string {
  return process.env.INQUIRY_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
}

function smtpConfigured(): boolean {
  return Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim());
}

function resendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export function isInquiryEmailConfigured(): boolean {
  return smtpConfigured() || resendConfigured();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function displayOrDash(value: string): string {
  return value.trim() ? value : "—";
}

function estimateLabel(amount: number | null): string {
  return amount === null ? "Custom quote" : formatUsd(amount);
}

function emailRows(payload: InquiryEmailPayload): Array<[string, string]> {
  const { inquiry, summary } = payload;
  return [
    ["Reference", payload.id],
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Phone", displayOrDash(inquiry.phone)],
    ["Event date", inquiry.eventDate],
    ["Event type", inquiry.eventType],
    ["Package / games", `${summary.packageName} (${pricing.packages[inquiry.packageId].includes})`],
    ["Pickup or delivery", summary.fulfillmentLabel],
    ["Town / ZIP / venue", inquiry.eventTown],
    ["Weekend estimate", estimateLabel(summary.estimatedPrice)],
    ["Damage deposit", `${formatUsd(summary.damageDeposit)} refundable`],
    ["Notes", displayOrDash(inquiry.notes)],
    ["Submitted", payload.submittedAt],
  ];
}

export function buildInquiryEmail(payload: InquiryEmailPayload): {
  subject: string;
  text: string;
  html: string;
} {
  const { inquiry, summary } = payload;
  const subject = `[Sonoma Lawn Games Quote] ${summary.packageName} — ${inquiry.eventDate} (${inquiry.name})`;
  const rows = emailRows(payload);

  const text = [
    "New quote inquiry for Sonoma Lawn Games",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Reply to this email to respond directly to the customer.",
  ].join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <th align="left" style="padding:8px 12px;border-bottom:1px solid #e4d7c3;color:#5c5346;font-weight:600;width:180px;vertical-align:top;">${escapeHtml(label)}</th>
          <td style="padding:8px 12px;border-bottom:1px solid #e4d7c3;color:#1f1a14;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f6efe4;font-family:Georgia,serif;color:#1f1a14;">
    <div style="max-width:640px;margin:0 auto;background:#fffaf3;border:1px solid #e4d7c3;border-radius:16px;padding:24px;">
      <p style="margin:0 0 8px;letter-spacing:0.16em;text-transform:uppercase;font-size:12px;color:#8a5a2b;font-family:Arial,sans-serif;">${escapeHtml(site.name)}</p>
      <h1 style="margin:0 0 16px;font-size:24px;">New quote inquiry</h1>
      <p style="margin:0 0 20px;font-family:Arial,sans-serif;line-height:1.5;">A customer submitted a weekend rental request. Hit Reply to write back to ${escapeHtml(inquiry.email)}.</p>
      <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
        ${htmlRows}
      </table>
    </div>
  </body>
</html>`;

  return { subject, text, html };
}

async function sendWithSmtp(payload: InquiryEmailPayload): Promise<void> {
  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASS!.replaceAll(" ", "");
  const { subject, text, html } = buildInquiryEmail(payload);

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `${site.name} <${user}>`,
    to: inquiryToEmail(),
    replyTo: payload.inquiry.email,
    subject,
    text,
    html,
  });
}

async function sendWithResend(payload: InquiryEmailPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY!.trim();
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `${site.name} <${inquiryToEmail()}>`;
  const { subject, text, html } = buildInquiryEmail(payload);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [inquiryToEmail()],
      reply_to: payload.inquiry.email,
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend delivery failed (${response.status}): ${detail}`);
  }
}

export async function sendInquiryEmail(
  payload: InquiryEmailPayload,
): Promise<"smtp" | "resend" | "skipped"> {
  if (smtpConfigured()) {
    await sendWithSmtp(payload);
    return "smtp";
  }

  if (resendConfigured()) {
    await sendWithResend(payload);
    return "resend";
  }

  console.warn(
    "Inquiry email skipped: set SMTP_USER and SMTP_PASS, or RESEND_API_KEY, to deliver quote alerts.",
    { id: payload.id },
  );
  return "skipped";
}
