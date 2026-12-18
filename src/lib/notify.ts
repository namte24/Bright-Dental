import "server-only";
import type { Booking } from "./booking";
import { site } from "@/content/site";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Sends the clinic an alert for a new appointment request.
 * Uses Resend's REST API when RESEND_API_KEY and BOOKING_NOTIFY_EMAIL are set.
 * Without them: in development the request is logged; in production it fails
 * so the patient is told to call instead of the request being silently lost.
 */
export async function sendBookingAlert(b: Booking): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_NOTIFY_EMAIL;
  const from = process.env.BOOKING_FROM_EMAIL ?? "Bright Dental Website <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Name", b.name],
    ["Phone", b.phone],
    ["Email", b.email || "—"],
    ["Preferred date", b.date],
    ["Preferred time", b.time],
    ["Reason", b.reason === "Other" ? `Other: ${b.reasonOther}` : b.reason],
    ["Patient", b.patientType === "new" ? "New patient" : b.patientType === "existing" ? "Existing patient" : "—"],
    ["Note", b.note || "—"],
  ];

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[booking] Email not configured; request received:\n" + rows.map(([k, v]) => `  ${k}: ${v}`).join("\n"));
      return true;
    }
    console.error("[booking] RESEND_API_KEY / BOOKING_NOTIFY_EMAIL not set; request not delivered.");
    return false;
  }

  const html = `
    <h2>New appointment request — ${esc(site.name)}</h2>
    <p>This is a request, not a confirmed booking. Please contact the patient to confirm.</p>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><th align="left">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}
    </table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        subject: `Appointment request: ${b.name} — ${b.date} (${b.time})`,
        html,
        ...(b.email ? { reply_to: b.email } : {}),
      }),
    });
    if (!res.ok) {
      console.error("[booking] Resend error", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[booking] Failed to send alert", err);
    return false;
  }
}
