import { configReady, db, json, cleanText, cleanMobile } from "../../../lib/news-db";

const CATEGORIES = ["Aarti", "Bhajan", "Katha", "Chalisa"];

export async function GET() {
  if (!configReady()) return json({ error: "Setup haje poora nahi hoya." }, 500);
  try {
    const rows = await db.select("aarti_posts",
      "select=id,name,title,category,lyrics,created_at&status=eq.approved&order=created_at.desc&limit=200");
    return json({ posts: rows });
  } catch {
    return json({ error: "Aartiyan load nahi hoyian. Dobara try karo." }, 500);
  }
}

export async function POST(req) {
  if (!configReady()) return json({ error: "Setup haje poora nahi hoya." }, 500);
  let body;
  try { body = await req.json(); } catch { return json({ error: "Galat request." }, 400); }

  const mobile = cleanMobile(body.mobile);
  if (!mobile) return json({ error: "Sahi 10 ank da mobile number likho." }, 400);
  const title = cleanText(body.title, 150);
  if (!title) return json({ error: "Aarti/bhajan da naam zaroor likho." }, 400);
  const lyrics = cleanText(body.lyrics, 20000);
  if (lyrics.length < 20) return json({ error: "Poore bol likho, bahut chhote ne." }, 400);
  const category = CATEGORIES.includes(body.category) ? body.category : "Aarti";
  const name = cleanText(body.name, 80);

  try {
    const pending = await db.select("aarti_posts",
      `select=id&mobile=eq.${mobile}&status=eq.pending`);
    if (pending.length >= 5)
      return json({ error: "Tuhadiyan 5 aartiyan haje approve hon waliyan ne. Pehle ohna da intezaar karo." }, 400);
    await db.insert("aarti_posts", { name, mobile, title, category, lyrics, status: "pending" });
    return json({ ok: true });
  } catch {
    return json({ error: "Save nahi hoya. Dobara try karo." }, 500);
  }
}
