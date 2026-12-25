// SDS LIVE News — shared server helpers.
// Server-only: SUPABASE_SERVICE_ROLE_KEY holds the Supabase secret key
// (sb_secret_... on new projects, legacy service_role JWT on older ones).
// It is never sent to the browser.
import crypto from "crypto";

const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const SERVICE_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();

export function configReady() {
  return Boolean(SUPABASE_URL && SERVICE_KEY);
}

async function sb(path, options = {}) {
  // New secret keys (sb_secret_...) are not JWTs: Supabase rejects them on
  // the Authorization: Bearer header, so send them on apikey only.
  // Legacy service_role JWTs need both headers.
  const authHeaders = SERVICE_KEY.startsWith("sb_")
    ? { apikey: SERVICE_KEY }
    : { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` };
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      ...authHeaders,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(options.headers || {}),
    },
    cache: "no-store",
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!res.ok) {
    const msg =
      (data && (data.message || data.hint || data.code)) ||
      `Database error (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const db = {
  select: (table, query) => sb(`${table}?${query}`, { method: "GET" }),
  insert: (table, row) =>
    sb(table, { method: "POST", body: JSON.stringify(row) }),
  update: (table, query, patch) =>
    sb(`${table}?${query}`, { method: "PATCH", body: JSON.stringify(patch) }),
  remove: (table, query) =>
    sb(`${table}?${query}`, {
      method: "DELETE",
      headers: { Prefer: "return=minimal" },
    }),
};

// ---- Password hashing (scrypt + salt) ----
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, hash] = stored.split(":");
  const check = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(
    Buffer.from(hash, "hex"),
    Buffer.from(check, "hex")
  );
}

// ---- Session token (HMAC signed, secret derived from service key) ----
function sign(payload) {
  return crypto
    .createHmac("sha256", SERVICE_KEY || "missing")
    .update(payload)
    .digest("hex");
}

export function makeToken(mobile) {
  const payload = Buffer.from(
    JSON.stringify({ mobile, exp: Date.now() + 30 * 24 * 60 * 60 * 1000 })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (sign(payload) !== sig) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (!data.mobile || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export function adminToken() {
  const payload = Buffer.from(
    JSON.stringify({ admin: true, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })
  ).toString("base64url");
  return `${payload}.${sign("admin:" + payload)}`;
}

export function isAdminToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  if (sign("admin:" + payload) !== sig) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.admin === true && data.exp > Date.now();
  } catch {
    return false;
  }
}

// ---- Validation ----
export const PROGRAMME_TYPES = [
  "Baba Balak Nath Ji Chowki",
  "Mata Rani Jagran",
  "Bhajan/Kirtan",
  "Katha/Satsang",
  "Shobha Yatra",
  "Langar/Seva",
];

export function cleanMobile(v) {
  const d = String(v || "").replace(/\D/g, "").slice(-10);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function cleanText(v, max) {
  return String(v || "").trim().slice(0, max);
}

export function json(data, status = 200) {
  return Response.json(data, { status });
}

export function publicPost(row) {
  return {
    id: row.id,
    programme_type: row.programme_type,
    programme_date: row.programme_date,
    place: row.place,
    organiser: row.organiser,
    headline: row.headline,
    details: row.details,
    photo: row.photo_base64 || null,
    status: row.status,
    created_at: row.created_at,
  };
}
