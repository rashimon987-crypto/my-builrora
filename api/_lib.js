import crypto from "node:crypto";

export const json = (body, status = 200) => Response.json(body, { status });
export const hmac = (text, secret) => crypto.createHmac("sha256", secret).update(text).digest("hex");
export const same = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// Server-only Supabase access. The service key lives in Vercel settings, never in the website files.
export async function supa(path, options = {}) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const res = await fetch(process.env.SUPABASE_URL + path, {
    ...options,
    headers: { apikey: key, "content-type": "application/json", ...(key.startsWith("eyJ") ? { authorization: `Bearer ${key}` } : {}), ...options.headers },
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${text}`);
  return text ? JSON.parse(text) : null;
}

export const applyPayment = (order, payment) =>
  supa("/rest/v1/rpc/apply_payment", { method: "POST", body: JSON.stringify({ p_order: order, p_payment: payment }) });
