import {
  db,
  configReady,
  hashPassword,
  verifyPassword,
  makeToken,
  readToken,
  cleanMobile,
  cleanText,
  json,
  publicPost,
  PROGRAMME_TYPES,
} from "../../../lib/news-db";

export const dynamic = "force-dynamic";

const POST_FIELDS =
  "id,programme_type,programme_date,place,organiser,headline,details,photo_base64,status,created_at";


export async function GET(req) {
  if (!configReady()) {
    return json({ error: "News setup haje poora nahi hoya." }, 500);
  }

  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    // Single news by ID
    if (id) {
      const rows = await db.select(
        "news_posts",
        `select=${POST_FIELDS}&id=eq.${encodeURIComponent(id)}&status=eq.approved&limit=1`
      );

      if (!rows.length) {
        return json({ error: "News nahi mili." }, 404);
      }

      return json({ post: publicPost(rows[0]) });
    }

    // All approved news
    const rows = await db.select(
      "news_posts",
      `select=${POST_FIELDS}&status=eq.approved&order=created_at.desc&limit=50`
    );

    return json({ posts: rows.map(publicPost) });

  } catch (e) {
    return json({ error: "Khabran load nahi hoyian. Dobara try karo." }, 500);
  }
}

  if (!configReady()) {
    return json({ error: "News setup haje poora nahi hoya." }, 500);
  }
  try {
    const rows = await db.select(
      "news_posts",
      `select=${POST_FIELDS}&status=eq.approved&order=created_at.desc&limit=50`
    );
    return json({ posts: rows.map(publicPost) });
  } catch (e) {
    return json({ error: "Khabran load nahi hoyian. Dobara try karo." }, 500);
  }
}

export async function POST(req) {
  if (!configReady()) {
    return json({ error: "News setup haje poora nahi hoya." }, 500);
  }
  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Galat request." }, 400);
  }
  const action = body.action;

  try {
    if (action === "register") {
      const mobile = cleanMobile(body.mobile);
      const name = cleanText(body.name, 80);
      const password = String(body.password || "");
      if (!mobile) return json({ error: "Sahi 10 ank da mobile number pao." }, 400);
      if (!name) return json({ error: "Apna naam likho." }, 400);
      if (password.length < 6)
        return json({ error: "Password ghato-ghat 6 akhar da rakho." }, 400);
      const existing = await db.select(
        "news_users",
        `select=mobile&mobile=eq.${mobile}`
      );
      if (existing.length)
        return json(
          { error: "Eh mobile number pehle hi register hai. Login karo." },
          409
        );
      await db.insert("news_users", {
        mobile,
        name,
        password_hash: hashPassword(password),
      });
      return json({ token: makeToken(mobile), name, mobile });
    }

    if (action === "login") {
      const mobile = cleanMobile(body.mobile);
      const password = String(body.password || "");
      if (!mobile) return json({ error: "Sahi mobile number pao." }, 400);
      const rows = await db.select(
        "news_users",
        `select=mobile,name,password_hash&mobile=eq.${mobile}`
      );
      if (!rows.length || !verifyPassword(password, rows[0].password_hash)) {
        return json({ error: "Mobile number ya password galat hai." }, 401);
      }
      return json({ token: makeToken(mobile), name: rows[0].name, mobile });
    }

    if (action === "submit") {
      const session = readToken(body.token);
      if (!session) return json({ error: "Pehle login karo." }, 401);
      const programme_type = cleanText(body.programme_type, 60);
      const programme_date = cleanText(body.programme_date, 20);
      const place = cleanText(body.place, 120);
      const organiser = cleanText(body.organiser, 120);
      const headline = cleanText(body.headline, 160);
      const details = cleanText(body.details, 4000);
      const photo = body.photo ? String(body.photo) : null;
      if (!PROGRAMME_TYPES.includes(programme_type))
        return json({ error: "Program di kisam chuno." }, 400);
      if (!place || !organiser || !headline || !details)
        return json(
          { error: "Jagah, ayojak, headline te details saare bharo." },
          400
        );
      if (photo) {
        if (!photo.startsWith("data:image/"))
          return json({ error: "Photo sahi nahi hai." }, 400);
        if (photo.length > 1500000)
          return json({ error: "Photo bahut vaddi hai, chhoti photo pao." }, 400);
      }
      // Basic flood guard: max 5 pending posts per user
      const pending = await db.select(
        "news_posts",
        `select=id&user_mobile=eq.${session.mobile}&status=eq.pending`
      );
      if (pending.length >= 5)
        return json(
          { error: "Tuhadiyan 5 khabran pehle hi approval layi paiyan ne." },
          429
        );
      await db.insert("news_posts", {
        user_mobile: session.mobile,
        programme_type,
        programme_date: programme_date || null,
        place,
        organiser,
        headline,
        details,
        photo_base64: photo,
        status: "pending",
      });
      return json({
        ok: true,
        message:
          "Khabar bhej ditti gayi hai. Approval ton baad Latest News vich dikhegi.",
      });
    }

    if (action === "my-news") {
      const session = readToken(body.token);
      if (!session) return json({ error: "Pehle login karo." }, 401);
      const rows = await db.select(
        "news_posts",
        `select=${POST_FIELDS}&user_mobile=eq.${session.mobile}&order=created_at.desc&limit=50`
      );
      return json({ posts: rows.map(publicPost) });
    }

    return json({ error: "Galat action." }, 400);
  } catch (e) {
    return json({ error: "Kujh galat ho gaya. Dobara try karo." }, 500);
  }
}
