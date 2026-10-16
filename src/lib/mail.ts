import "server-only";

/** Sends through Resend's HTTP API. Without RESEND_API_KEY it does nothing; submissions are still saved. */
export async function sendMail(m: { to: string; subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, skipped: true };
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM || "FinoVeda website <website@finoveda.com>", to: [m.to], subject: m.subject, text: m.text, reply_to: m.replyTo }),
      signal: AbortSignal.timeout(8000),
    });
    return { ok: r.ok };
  } catch { return { ok: false }; }
}
