import { configReady, db, json, cleanText, cleanMobile } from "../../../lib/news-db";

const CATEGORIES = ["Chowki", "Jagran", "Bhajan/Kirtan", "Katha", "Langar", "Other"];

export async function GET() {
  if (!configReady()) return json({ error: "Setup haje poora nahi hoya." }, 500);
  try {
    const rows = await db.select("gallery_posts",
      "select=id,name,title,category,place,programme_date,photos,pinned,created_at&status=eq.approved&order=pinned.desc,created_at.desc&limit=100");
    return json({ posts: rows });
  } catch {
    return json({ error: "Gallery load nahi hoyi. Dobara try karo." }, 500);
  }
}

export async function POST(req) {
  if (!configReady()) return json({ error: "Setup haje poora nahi hoya." }, 500);
  let body;
  try { body = await req.json(); } catch { return json({ error: "Galat request." }, 400); }

  const mobile = cleanMobile(body.mobile);
  if (!mobile) return json({ error: "Sahi 10 ank da mobile number likho." }, 400);
  const title = cleanText(body.title, 150);
  if (!title) return json({ error: "Program da title zaroor likho." }, 400);
  const category = CATEGORIES.includes(body.category) ? body.category : "Other";
  const name = cleanText(body.name, 80);
  const place = cleanText(body.place, 120);
  const programme_date = /^\d{4}-\d{2}-\d{2}$/.test(body.programme_date || "") ? body.programme_date : null;

  const photos = Array.isArray(body.photos) ? body.photos : [];
  if (photos.length < 1) return json({ error: "Ghato-ghat 1 photo chuno." }, 400);
  if (photos.length > 10) return json({ error: "Ik vaari 10 photo tak hi bhej sakde ho." }, 400);
  for (const p of photos) {
    if (typeof p !== "string" || !p.startsWith("data:image/") || p.length > 600000)
      return json({ error: "Photo bahut vaddi hai ja sahi nahi. Chhoti photo chuno." }, 400);
  }

  try {
    const pending = await db.select("gallery_posts",
      `select=id&mobile=eq.${mobile}&status=eq.pending`);
    if (pending.length >= 5)
      return json({ error: "Tuhadiyan 5 gallery post haje approve hon waliyan ne. Pehle ohna da intezaar karo." }, 400);
    await db.insert("gallery_posts", { name, mobile, title, category, place, programme_date, photos, status: "pending" });
    return json({ ok: true });
  } catch {
    return json({ error: "Save nahi hoya. Dobara try karo." }, 500);
  }
}
