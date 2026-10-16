import "server-only";
import { unstable_cache } from "next/cache";
import { S } from "./content";
import { anon } from "./supabase";

export type Settings = {
  company: string; brand: string; tagline: string; cin: string; incorporated: string; office: string;
  email: string; email2: string; mobile: string; phone: string; whatsapp: string; website: string;
  portalUrl: string; formatsUrl: string; bookingUrl: string; gstin: string; mapsUrl: string;
  ga4Id: string; gscVerification: string; mailTo: string; governanceEmail: string;
};

const DEFAULTS: Settings = {
  ...(S.settings as unknown as Settings),
  ga4Id: process.env.GA4_ID || "", gscVerification: process.env.GSC_VERIFICATION || "",
  mailTo: process.env.MAIL_TO || "info@finoveda.com", governanceEmail: "governance@finoveda.com",
};

/** Owner-editable keys and how they are checked before they reach a page. */
export const SETTING_RULES: Record<keyof Settings, RegExp | null> = {
  company: null, brand: null, tagline: null, cin: /^[A-Z0-9]{21}$/, incorporated: null, office: null,
  email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, email2: /^([^@\s]+@[^@\s]+\.[^@\s]+)?$/, mobile: /^[+\d\s-]{0,20}$/, phone: /^[+\d\s-]{0,20}$/,
  whatsapp: /^(\d{8,15})?$/, website: null, portalUrl: /^(https:\/\/\S+)?$/, formatsUrl: /^(https:\/\/\S+)?$/, bookingUrl: /^(https:\/\/\S+)?$/,
  gstin: /^([0-9A-Z]{15})?$/, mapsUrl: /^(https:\/\/\S+)?$/, ga4Id: /^(G-[A-Z0-9]{4,16})?$/, gscVerification: /^([A-Za-z0-9_-]{10,100})?$/,
  mailTo: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, governanceEmail: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
};

export const getSettings = unstable_cache(async (): Promise<Settings> => {
  const db = anon();
  if (!db) return DEFAULTS;
  try {
    const { data } = await db.from("settings").select("key,value");
    const out: Settings = { ...DEFAULTS };
    for (const row of data || []) {
      const k = row.key as keyof Settings, v = row.value;
      if (k in SETTING_RULES && typeof v === "string") { const rule = SETTING_RULES[k]; if (!rule || rule.test(v)) (out as any)[k] = v; }
    }
    return out;
  } catch { return DEFAULTS; }
}, ["settings-v1"], { tags: ["settings"], revalidate: 3600 });
