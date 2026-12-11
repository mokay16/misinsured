"use server";

import { PHONE } from "@/lib/site";

export type ContactState = { status: "idle" | "sent" | "error"; message?: string };

const MESSAGE_LIMIT = 750;

const INSURANCE_TYPES: Record<string, string> = {
  property: "Property / Homeowners",
  "tenants-landlords": "Tenants / Landlords",
  fire: "Fire",
  "business-interruption": "Business Interruption",
  auto: "Auto",
  life: "Life",
  "health-disability": "Health / Disability",
  other: "Other",
};

function field(data: FormData, name: string, max = 200): string {
  const v = data.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Sends a contact-form inquiry by email through Resend (https://resend.com).
 * Needs these environment variables on the server:
 *   RESEND_API_KEY      API key from Resend
 *   CONTACT_TO_EMAIL    inbox that receives inquiries (comma-separate for several)
 *   CONTACT_FROM_EMAIL  sender on a domain verified in Resend, e.g. "MisInsured <inquiries@misinsured.com>"
 */
export async function sendInquiry(_prev: ContactState, data: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (field(data, "company")) return { status: "sent" };

  const f = {
    firstName: field(data, "firstName", 80),
    lastName: field(data, "lastName", 80),
    email: field(data, "email", 160),
    phone: field(data, "phone", 40),
    preferredContact: field(data, "preferredContact", 10) === "email" ? "Email" : "Phone",
    insuranceType: INSURANCE_TYPES[field(data, "insuranceType", 40)] ?? "",
    subject: field(data, "subject", 160),
    message: field(data, "message", MESSAGE_LIMIT),
  };

  if (!f.firstName || !f.lastName || !f.phone || !f.subject || !f.message || !f.insuranceType) {
    return { status: "error", message: "Please fill in every required field." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (data.get("consent") !== "on") {
    return { status: "error", message: "Please agree to the privacy policy to send your message." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const fallback = `We couldn't send your message right now. Please call us at ${PHONE.vanity} / ${PHONE.digits}.`;

  if (!apiKey || !to || !from) {
    console.error("Contact form is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return { status: "error", message: fallback };
  }

  const rows: [string, string][] = [
    ["Name", `${f.firstName} ${f.lastName}`],
    ["Email", f.email],
    ["Phone", f.phone],
    ["Preferred contact", f.preferredContact],
    ["Insurance type", f.insuranceType],
    ["Subject", f.subject],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${f.message}`;
  const html = `<table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p style="white-space:pre-wrap">${escapeHtml(f.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: f.email,
        subject: `Website inquiry: ${f.subject}`,
        text,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Resend rejected the contact email", res.status, await res.text());
      return { status: "error", message: fallback };
    }
  } catch (err) {
    console.error("Contact email failed", err);
    return { status: "error", message: fallback };
  }

  return { status: "sent" };
}
