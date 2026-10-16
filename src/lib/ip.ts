/** The visitor's IP address as the host reports it (Vercel first, then the usual proxy headers). Used only to make a salted hash. */
export function clientIp(h: Headers) {
  return h.get("x-vercel-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || (h.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
}
