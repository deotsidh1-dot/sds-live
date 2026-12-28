import { configReady, db, json, cleanText, cleanMobile } from "../../../lib/news-db";

const CATEGORIES = ["Baba Balak Nath", "Mata Rani", "Shiv", "Krishna", "Hanuman", "Gurdwara", "Hor"];
function cleanUrl(u) {
  u = cleanText(u, 500);
  if (!u) return "";
  if (!/^https?:\/\//i.test(u)) return "";
  return u;
}

export async function GET() {
  if (!configReady()) return json({ error: "Setup haje poora nahi hoya." }, 500);
  try {
    const rows = await db.select("mandir_posts",
      "select=id,name,category,city,location,maps_link,history,timings,special_day,youtube_link,photos,created_at&status=eq.approved&order=created_at.desc&limit=200");
    return json({ posts: rows });
  } catch {
    return json({ error: "Mandir load nahi hoye. Dobara try karo." }, 500);
  }
}

export async function POST(req) {
  if (!configReady()) return json({ error: "Setup haje poora nahi hoya." }, 500);
  let body;
  try { body = await req.json(); } catch { return json({ error: "Galat request." }, 400); }

  const mobile = cleanMobile(body.mobile);
  if (!mobile) return json({ error: "Sahi 10 ank da mobile number likho." }, 400);
  const name = cleanText(body.name, 150);
  if (!name) return json({ error: "Mandir da naam zaroor likho." }, 400);
  const city = cleanText(body.city, 100);
  if (!city) return json({ error: "Shehar zaroor likho." }, 400);
  const category = CATEGORIES.includes(body.category) ? body.category : "Hor";
  const location = cleanText(body.location, 300);
  const maps_link = cleanUrl(body.maps_link);
  const history = cleanText(body.history, 5000);
  const timings = cleanText(body.timings, 200);
  const special_day = cleanText(body.special_day, 200);
  const youtube_link = cleanUrl(body.youtube_link);
  const submitter_name = cleanText(body.submitter_name, 80);

  const photos = Array.isArray(body.photos) ? body.photos : [];
  if (photos.length < 1) return json({ error: "Ghato-ghat 1 main photo chuno." }, 400);
  if (photos.length > 8) return json({ error: "Main photo + 7 tak hor photo hi bhej sakde ho." }, 400);
  for (const p of photos) {
    if (typeof p !== "string" || !p.startsWith("data:image/") || p.length > 600000)
      return json({ error: "Photo bahut vaddi hai ja sahi nahi. Chhoti photo chuno." }, 400);
  }

  try {
    const pending = await db.select("mandir_posts",
      `select=id&mobile=eq.${mobile}&status=eq.pending`);
    if (pending.length >= 5)
      return json({ error: "Tuhade 5 mandir haje approve hon wale ne. Pehle ohna da intezaar karo." }, 400);
    await db.insert("mandir_posts", { name, category, city, location, maps_link, history, timings, special_day, youtube_link, photos, submitter_name, mobile, status: "pending" });
    return json({ ok: true });
  } catch {
    return json({ error: "Save nahi hoya. Dobara try karo." }, 500);
  }
}
