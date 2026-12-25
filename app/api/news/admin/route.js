import {
  db,
  configReady,
  adminToken,
  isAdminToken,
  json,
  publicPost,
} from "../../../../lib/news-db";

export const dynamic = "force-dynamic";

const POST_FIELDS =
  "id,user_mobile,programme_type,programme_date,place,organiser,headline,details,photo_base64,status,created_at";

export async function POST(req) {
  if (!configReady() || !process.env.ADMIN_PASSWORD) {
    return json({ error: "News setup haje poora nahi hoya." }, 500);
  }
  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Galat request." }, 400);
  }

  try {
    if (body.action === "admin-login") {
      if (String(body.password || "") !== process.env.ADMIN_PASSWORD) {
        return json({ error: "Admin password galat hai." }, 401);
      }
      return json({ token: adminToken() });
    }

    if (!isAdminToken(body.token)) {
      return json({ error: "Pehle admin login karo." }, 401);
    }

    if (body.action === "list") {
      const pending = await db.select(
        "news_posts",
        `select=${POST_FIELDS}&status=eq.pending&order=created_at.asc&limit=100`
      );
      const approved = await db.select(
        "news_posts",
        `select=${POST_FIELDS}&status=eq.approved&order=created_at.desc&limit=100`
      );
      const map = (r) => ({ ...publicPost(r), user_mobile: r.user_mobile });
      return json({ pending: pending.map(map), approved: approved.map(map) });
    }

    if (body.action === "approve" || body.action === "reject") {
      const id = String(body.id || "");
      if (!/^[0-9a-f-]{36}$/i.test(id))
        return json({ error: "Galat khabar." }, 400);
      const status = body.action === "approve" ? "approved" : "rejected";
      const rows = await db.update(
        "news_posts",
        `id=eq.${id}&status=eq.pending`,
        { status }
      );
      if (!rows.length)
        return json({ error: "Eh khabar pending vich nahi hai." }, 404);
      return json({ ok: true, status });
    }

    if (body.action === "delete") {
      const id = String(body.id || "");
      if (!/^[0-9a-f-]{36}$/i.test(id))
        return json({ error: "Galat khabar." }, 400);
      await db.remove("news_posts", `id=eq.${id}`);
      return json({ ok: true });
    }

    return json({ error: "Galat action." }, 400);
  } catch (e) {
    return json({ error: "Kujh galat ho gaya. Dobara try karo." }, 500);
  }
}
