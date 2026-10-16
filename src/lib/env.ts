import "server-only";

/** Canonical origin, no trailing slash. www is the primary host; the apex redirects to it. */
export const SITE_URL = (process.env.SITE_URL || "https://www.finoveda.com").replace(/\/$/, "");
export const SUPABASE_URL = process.env.SUPABASE_URL || "";
export const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "";
export const hasDb = () => !!(SUPABASE_URL && SUPABASE_KEY);
