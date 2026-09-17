import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const RECIPIENTS = [
  "trailertofuture@gmail.com",
  "singhal.aaradhya@gmail.com",
];

type Inquiry = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  stage?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
};

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );

const safeHeader = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Inquiry;

    // Quietly accept honeypot submissions without delivering spam.
    if (clean(body.website, 100)) {
      return NextResponse.json({ message: "Thanks. We’ll be in touch shortly." });
    }

    const inquiry = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      name: clean(body.name, 80),
      email: clean(body.email, 140).toLowerCase(),
      phone: clean(body.phone, 30),
      company: clean(body.company, 120),
      stage: clean(body.stage, 80),
      service: clean(body.service, 120),
      message: clean(body.message, 1200),
    };

    if (
      !inquiry.name ||
      !inquiry.company ||
      !inquiry.stage ||
      !inquiry.service ||
      inquiry.message.length < 10 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)
    ) {
      return NextResponse.json(
        { error: "Please complete the required fields with a valid work email." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email delivery is not configured yet. Please try again shortly." },
        { status: 503 },
      );
    }

    const submittedAt = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date(inquiry.createdAt));

    const fields = [
      ["Name", inquiry.name],
      ["Work email", inquiry.email],
      ["Phone", inquiry.phone || "Not provided"],
      ["Company", inquiry.company],
      ["Stage", inquiry.stage],
      ["Service needed", inquiry.service],
      ["Submitted", `${submittedAt} IST`],
      ["Reference", inquiry.id],
    ];

    const rows = fields
      .map(
        ([label, value]) => `
          <tr>
            <td style="padding:10px 14px;color:#64718c;font-size:13px;border-bottom:1px solid #e7eef9;vertical-align:top;width:150px">${escapeHtml(label)}</td>
            <td style="padding:10px 14px;color:#081b45;font-size:14px;font-weight:600;border-bottom:1px solid #e7eef9;vertical-align:top">${escapeHtml(value)}</td>
          </tr>`,
      )
      .join("");

    const text = [
      "New Finoveda diagnostic enquiry",
      "",
      ...fields.map(([label, value]) => `${label}: ${value}`),
      "",
      "What they need help with:",
      inquiry.message,
    ].join("\n");

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send(
      {
        from: "Finoveda <info@finoveda.com>",
        to: RECIPIENTS,
        replyTo: inquiry.email,
        subject: `New Finoveda diagnostic enquiry — ${safeHeader(inquiry.company)}`,
        text,
        html: `
          <!doctype html>
          <html lang="en">
            <body style="margin:0;background:#f3f6fc;font-family:Arial,sans-serif;color:#081b45">
              <div style="padding:32px 16px">
                <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #dbe5f4;border-radius:20px;overflow:hidden">
                  <div style="background:#081b45;padding:28px 30px;color:#ffffff">
                    <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#a9c7ff;margin-bottom:8px">Finoveda website</div>
                    <h1 style="font-size:25px;line-height:1.2;margin:0">New diagnostic enquiry</h1>
                  </div>
                  <div style="padding:24px 16px 6px">
                    <table role="presentation" style="border-collapse:collapse;width:100%">${rows}</table>
                  </div>
                  <div style="padding:18px 30px 30px">
                    <div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#64718c;margin-bottom:10px">What they need help with</div>
                    <div style="font-size:15px;line-height:1.65;background:#f3f6fc;border-radius:14px;padding:18px;color:#102a60">${escapeHtml(inquiry.message).replace(/\n/g, "<br />")}</div>
                    <p style="font-size:12px;line-height:1.5;color:#64718c;margin:18px 0 0">Replying to this email will reply directly to ${escapeHtml(inquiry.name)} at ${escapeHtml(inquiry.email)}.</p>
                  </div>
                </div>
              </div>
            </body>
          </html>`,
      },
      { idempotencyKey: `diagnostic/${inquiry.id}` },
    );

    if (error || !data?.id) {
      console.error("Resend enquiry delivery failed", error);
      return NextResponse.json(
        { error: "We couldn’t send that just now. Please try again in a moment." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { message: "We’ll review the context and respond with a useful first step—not a generic pitch." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Enquiry request failed", error);
    return NextResponse.json(
      { error: "We couldn’t send that just now. Please try again in a moment." },
      { status: 500 },
    );
  }
}
