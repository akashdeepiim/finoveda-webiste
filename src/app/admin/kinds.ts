export const KIND_LABEL: Record<string, string> = {
  health_check: "Health Check leads", contact: "Enquiries", callback: "Call requests", application: "Job applications",
  partner: "Professional firms", order: "Store orders", newsletter: "Newsletter",
};
export const KIND_ORDER = ["health_check", "contact", "callback", "order", "application", "partner", "newsletter"];
export const when = (iso: string) => { const d = new Date(iso); return isNaN(+d) ? "" : d.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }); };

/** The statuses each kind of submission moves through. */
export const STATUSES: Record<string, string[]> = {
  health_check: ["New", "Contacted", "Proposal sent", "Onboarding", "Not a fit"],
  contact: ["New", "Replied", "Call booked", "Closed"], callback: ["New", "Replied", "Call booked", "Closed"],
  application: ["New", "Shortlisted", "Interview", "Rejected", "Hired"], partner: ["New", "In discussion", "Working together", "Not now"],
  order: ["New", "Awaiting payment", "Paid", "Delivered", "Refunded", "Cancelled"], newsletter: ["New", "Active", "Unsubscribed"],
};
