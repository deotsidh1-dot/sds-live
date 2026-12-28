import { configReady, db, json, adminToken, isAdminToken } from "../../../../lib/news-db";

export async function POST(req) {
  if (!configReady()) return json({ error: "Setup haje poora nahi hoya." }, 500);
  let body;
  try { body = await req.json(); } catch { return json({ error: "Galat request." }, 400); }

  if (body.action === "login") {
    if (!process.env.ADMIN_PASSWORD || body.password !== process.env.ADMIN_PASSWORD)
      return json({ error: "Admin password galat hai." }, 401);
    return json({ token: adminToken() });
  }
  if (!isAdminToken(body.token)) return json({ error: "Pehla admin login karo." }, 401);

  try {
    if (body.action === "list") {
      const pending = await db.select("gallery_posts",
        "select=*&status=eq.pending&order=created_at.desc");
      const approved = await db.select("gallery_posts",
        "select=*&status=eq.approved&order=created_at.desc&limit=100");
      return json({ pending, approved });
    }
    if (body.action === "approve" || body.action === "reject") {
      if (!body.id) return json({ error: "Post nahi labhi." }, 400);
      const status = body.action === "approve" ? "approved" : "rejected";
      await db.update("gallery_posts", `id=eq.${encodeURIComponent(body.id)}`, { status });
      return json({ ok: true });
    }
    if (body.action === "pin" || body.action === "unpin") {
      if (!body.id) return json({ error: "Post nahi labhi." }, 400);
      await db.update("gallery_posts", `id=eq.${encodeURIComponent(body.id)}`, { pinned: body.action === "pin" });
      return json({ ok: true });
    }
    if (body.action === "delete") {
      if (!body.id) return json({ error: "Post nahi labhi." }, 400);
      await db.remove("gallery_posts", `id=eq.${encodeURIComponent(body.id)}`);
      return json({ ok: true });
    }
    return json({ error: "Galat action." }, 400);
  } catch {
    return json({ error: "Save nahi hoya. Dobara try karo." }, 500);
  }
}
