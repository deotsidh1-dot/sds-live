
"use client";

import { useEffect, useState } from "react";

const TYPES = [
  "Baba Balak Nath Ji Chowki",
  "Mata Rani Jagran",
  "Bhajan/Kirtan",
  "Katha/Satsang",
  "Shobha Yatra",
  "Langar/Seva",
];

const T = {
  pa: {
    title: "ਧਾਰਮਿਕ ਖ਼ਬਰਾਂ",
    sub: "SDS LIVE — Sidhnath De Sewadar",
    note: "ਸਿਰਫ਼ ਧਾਰਮਿਕ ਪ੍ਰੋਗਰਾਮਾਂ ਦੀਆਂ ਖ਼ਬਰਾਂ ਹੀ publish ਹੋਣਗੀਆਂ। ਹੋਰ ਖ਼ਬਰ approve ਨਹੀਂ ਹੋਵੇਗੀ।",
    tabs: ["ਧਾਰਮਿਕ ਖ਼ਬਰਾਂ", "ਪ੍ਰੋਗਰਾਮ ਭੇਜੋ", "ਮੇਰੀ ਖ਼ਬਰ", "Admin"],
    empty: "ਹਾਲੇ ਕੋਈ ਖ਼ਬਰ ਨਹੀਂ ਹੈ। ਪਹਿਲਾ ਪ੍ਰੋਗਰਾਮ ਭੇਜੋ।",
    loading: "Load ਹੋ ਰਿਹਾ ਹੈ…",
    date: "ਤਾਰੀਖ਼", place: "ਜਗ੍ਹਾ", organiser: "ਆਯੋਜਕ",
    loginTitle: "Login / ਨਵਾਂ Account",
    name: "ਤੁਹਾਡਾ ਨਾਮ", mobile: "Mobile Number (10 ਅੰਕ)", password: "Password (ਘੱਟੋ-ਘੱਟ 6 ਅੱਖਰ)",
    login: "Login ਕਰੋ", register: "ਨਵਾਂ Account ਬਣਾਓ", logout: "Logout",
    hello: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ",
    type: "ਪ੍ਰੋਗਰਾਮ ਦੀ ਕਿਸਮ", pdate: "ਪ੍ਰੋਗਰਾਮ ਦੀ ਤਾਰੀਖ਼",
    placePh: "ਪਿੰਡ / ਸ਼ਹਿਰ", organiserPh: "ਆਯੋਜਕ ਦਾ ਨਾਮ",
    headline: "Headline (ਸਿਰਲੇਖ)", details: "ਪੂਰੀ ਜਾਣਕਾਰੀ",
    photo: "Photo / Poster", submit: "ਖ਼ਬਰ ਭੇਜੋ", sending: "ਭੇਜ ਰਿਹਾ ਹੈ…",
    needLogin: "ਖ਼ਬਰ ਭੇਜਣ ਲਈ ਪਹਿਲਾਂ login ਕਰੋ।",
    myEmpty: "ਤੁਸੀਂ ਹਾਲੇ ਕੋਈ ਖ਼ਬਰ ਨਹੀਂ ਭੇਜੀ।",
    status: { pending: "Approval ਬਾਕੀ ਹੈ", approved: "Publish ਹੋ ਗਈ", rejected: "Approve ਨਹੀਂ ਹੋਈ" },
    adminTitle: "Admin Login", adminPass: "Admin Password", adminLogin: "Admin Login ਕਰੋ",
    pendingList: "Approval ਲਈ ਆਈਆਂ ਖ਼ਬਰਾਂ", approvedList: "Publish ਹੋਈਆਂ ਖ਼ਬਰਾਂ",
    approve: "✅ Approve", reject: "❌ Reject", del: "🗑 Delete",
    noPending: "ਕੋਈ ਖ਼ਬਰ approval ਲਈ ਨਹੀਂ ਹੈ।",
    home: "← Homepage",
  },
  hi: {
    title: "धार्मिक खबरें",
    sub: "SDS LIVE — Sidhnath De Sewadar",
    note: "केवल धार्मिक कार्यक्रमों की खबरें ही publish होंगी। अन्य खबर approve नहीं होगी।",
    tabs: ["धार्मिक खबरें", "कार्यक्रम भेजें", "मेरी खबर", "Admin"],
    empty: "अभी कोई खबर नहीं है। पहला कार्यक्रम भेजें।",
    loading: "Load हो रहा है…",
    date: "तारीख़", place: "जगह", organiser: "आयोजक",
    loginTitle: "Login / नया Account",
    name: "आपका नाम", mobile: "Mobile Number (10 अंक)", password: "Password (कम से कम 6 अक्षर)",
    login: "Login करें", register: "नया Account बनाएँ", logout: "Logout",
    hello: "नमस्ते",
    type: "कार्यक्रम का प्रकार", pdate: "कार्यक्रम की तारीख़",
    placePh: "गाँव / शहर", organiserPh: "आयोजक का नाम",
    headline: "Headline (शीर्षक)", details: "पूरी जानकारी",
    photo: "Photo / Poster", submit: "खबर भेजें", sending: "भेज रहे हैं…",
    needLogin: "खबर भेजने के लिए पहले login करें।",
    myEmpty: "आपने अभी कोई खबर नहीं भेजी।",
    status: { pending: "Approval बाकी है", approved: "Publish हो गई", rejected: "Approve नहीं हुई" },
    adminTitle: "Admin Login", adminPass: "Admin Password", adminLogin: "Admin Login करें",
    pendingList: "Approval के लिए आई खबरें", approvedList: "Publish हुई खबरें",
    approve: "✅ Approve", reject: "❌ Reject", del: "🗑 Delete",
    noPending: "कोई खबर approval के लिए नहीं है।",
    home: "← Homepage",
  },
  en: {
    title: "Religious News",
    sub: "SDS LIVE — Sidhnath De Sewadar",
    note: "Only religious programme news will be published. Other news will not be approved.",
    tabs: ["Religious News", "Send Programme", "My News", "Admin"],
    empty: "No news yet. Send the first programme.",
    loading: "Loading…",
    date: "Date", place: "Place", organiser: "Organiser",
    loginTitle: "Login / New Account",
    name: "Your name", mobile: "Mobile Number (10 digits)", password: "Password (at least 6 characters)",
    login: "Login", register: "Create New Account", logout: "Logout",
    hello: "Hello",
    type: "Programme type", pdate: "Programme date",
    placePh: "Village / City", organiserPh: "Organiser name",
    headline: "Headline", details: "Full details",
    photo: "Photo / Poster", submit: "Send News", sending: "Sending…",
    needLogin: "Please login first to send news.",
    myEmpty: "You have not sent any news yet.",
    status: { pending: "Approval pending", approved: "Published", rejected: "Not approved" },
    adminTitle: "Admin Login", adminPass: "Admin Password", adminLogin: "Admin Login",
    pendingList: "News waiting for approval", approvedList: "Published news",
    approve: "✅ Approve", reject: "❌ Reject", del: "🗑 Delete",
    noPending: "No news waiting for approval.",
    home: "← Homepage",
  },
};

const LANGS = [
  ["pa", "ਪੰਜਾਬੀ"],
  ["hi", "हिन्दी"],
  ["en", "English"],
];

async function api(path, body) {
  const res = await fetch(path, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Error");
  return data;
}

function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function NewsPage() {
  const [lang, setLang] = useState("pa");
  const [tab, setTab] = useState(0);
  const [posts, setPosts] = useState(null);
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: "", mobile: "", password: "",
    programme_type: TYPES[0], programme_date: "", place: "",
    organiser: "", headline: "", details: "",
  });
  const [photo, setPhoto] = useState(null);
  const [myPosts, setMyPosts] = useState(null);
  const [adminPass, setAdminPass] = useState("");
  const [admin, setAdmin] = useState(null);
  const t = T[lang];

  useEffect(() => {
    const saved = localStorage.getItem("sds-lang");
    if (saved && T[saved]) setLang(saved);
    const u = localStorage.getItem("sds-news-user");
    if (u) setUser(JSON.parse(u));
    api("/api/news")
      .then((d) => setPosts(d.posts))
      .catch((e) => { setPosts([]); setMsg(e.message); });
  }, []);

  function chooseLang(l) {
    setLang(l);
    localStorage.setItem("sds-lang", l);
  }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function auth(action) {
    setBusy(true); setMsg("");
    try {
      const d = await api("/api/news", {
        action, name: form.name, mobile: form.mobile, password: form.password,
      });
      setUser(d);
      localStorage.setItem("sds-news-user", JSON.stringify(d));
    } catch (e) { setMsg(e.message); }
    setBusy(false);
  }

  async function submitNews(e) {
    e.preventDefault();
    setBusy(true); setMsg("");
    try {
      const d = await api("/api/news", {
        action: "submit", token: user.token, ...form, photo,
      });
      setMsg(d.message);
      setForm({ ...form, place: "", organiser: "", headline: "", details: "", programme_date: "" });
      setPhoto(null);
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  }

  async function loadMine() {
    if (!user) return;
    try {
      const d = await api("/api/news", { action: "my-news", token: user.token });
      setMyPosts(d.posts);
    } catch (e) { setMsg(e.message); }
  }

  async function adminLogin() {
    setBusy(true); setMsg("");
    try {
      const d = await api("/api/news/admin", { action: "admin-login", password: adminPass });
      const list = await api("/api/news/admin", { action: "list", token: d.token });
      setAdmin({ token: d.token, ...list });
    } catch (e) { setMsg(e.message); }
    setBusy(false);
  }

  async function adminAct(action, id) {
    try {
      await api("/api/news/admin", { action, id, token: admin.token });
      const list = await api("/api/news/admin", { action: "list", token: admin.token });
      setAdmin({ token: admin.token, ...list });
      const d = await api("/api/news");
      setPosts(d.posts);
    } catch (e) { setMsg(e.message); }
  }

  const card = (p, extra) => (
    <article key={p.id} style={S.card}>
      {p.photo && <img src={p.photo} alt="" style={S.img} />}
      <div style={S.badge}>{p.programme_type}</div>
      <h3 style={S.h3}>{p.headline}</h3>
      <p style={S.meta}>
        {p.programme_date && <>📅 {t.date}: {p.programme_date} &nbsp;</>}
        📍 {t.place}: {p.place} &nbsp; 🙏 {t.organiser}: {p.organiser}
      </p>
      <p style={S.details}>{p.details}</p>

      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginTop: "16px"
      }}>
        <a
          href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
            p.headline + "\n" + p.details +
            "\nhttps://www.sidhnathdesewadar.com/news/" + encodeURIComponent(p.id)
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "#25D366",
            color: "#fff",
            padding: "11px 16px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          WhatsApp Share
        </a>

        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
            "https://www.sidhnathdesewadar.com/news/" + encodeURIComponent(p.id)
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "#1877F2",
            color: "#fff",
            padding: "11px 16px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          Facebook Share
        </a>

        <button
          type="button"
          onClick={() => {
            const newsUrl =
              "https://www.sidhnathdesewadar.com/news/" + encodeURIComponent(p.id);

            const shareText =
              p.headline + "\n" + p.details + "\n" + newsUrl;

            if (navigator.share) {
              navigator.share({
                title: p.headline,
                text: p.details,
                url: newsUrl
              }).catch(() => {});
            } else {
              navigator.clipboard.writeText(shareText);
              alert("News copied!");
            }
          }}
          style={{
            background: "#444",
            color: "#fff",
            padding: "11px 16px",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Other Share
        </button>
      </div>

      {extra}
    </article>
  );

  return (
    <main style={S.main}>
      <header style={S.header}>
        <a href="/" style={S.homeLink}>{t.home}</a>
        <h1 style={S.h1}>📰 {t.title}</h1>
        <p style={S.sub}>{t.sub}</p>
        <div style={S.langRow}>
          {LANGS.map(([code, label]) => (
            <button key={code} onClick={() => chooseLang(code)}
              style={{ ...S.langBtn, ...(lang === code ? S.langActive : {}) }}>
              {label}
            </button>
          ))}
        </div>
      </header>

      <p style={S.note}>{t.note}</p>

      <nav style={S.tabs}>
        {t.tabs.map((label, i) => (
          <button key={i}
            onClick={() => { setTab(i); setMsg(""); if (i === 2) loadMine(); }}
            style={{ ...S.tab, ...(tab === i ? S.tabActive : {}) }}>
            {label}
          </button>
        ))}
      </nav>

      {msg && <p style={S.msg}>{msg}</p>}

      {tab === 0 && (
        <section>
          {posts === null && <p style={S.center}>{t.loading}</p>}
          {posts && posts.length === 0 && <p style={S.center}>{t.empty}</p>}
          {posts && posts.map((p) => card(p))}
        </section>
      )}

      {tab === 1 && (
        <section style={S.panel}>
          {!user ? (
            <>
              <h2 style={S.h2}>{t.loginTitle}</h2>
              <input style={S.input} placeholder={t.name} value={form.name} onChange={set("name")} />
              <input style={S.input} placeholder={t.mobile} inputMode="numeric"
                value={form.mobile} onChange={set("mobile")} />
              <input style={S.input} type="password" placeholder={t.password}
                value={form.password} onChange={set("password")} />
              <button style={S.primary} disabled={busy} onClick={() => auth("login")}>{t.login}</button>
              <button style={S.secondary} disabled={busy} onClick={() => auth("register")}>{t.register}</button>
            </>
          ) : (
            <form onSubmit={submitNews}>
              <p style={S.hello}>
                {t.hello}, {user.name} ({user.mobile}){" "}
                <button type="button" style={S.linkBtn}
                  onClick={() => { setUser(null); localStorage.removeItem("sds-news-user"); }}>
                  {t.logout}
                </button>
              </p>
              <label style={S.label}>{t.type}</label>
              <select style={S.input} value={form.programme_type} onChange={set("programme_type")}>
                {TYPES.map((x) => <option key={x}>{x}</option>)}
              </select>
              <label style={S.label}>{t.pdate}</label>
              <input style={S.input} type="date" value={form.programme_date} onChange={set("programme_date")} />
              <input style={S.input} placeholder={`${t.place} — ${t.placePh}`} value={form.place} onChange={set("place")} required />
              <input style={S.input} placeholder={t.organiserPh} value={form.organiser} onChange={set("organiser")} required />
              <input style={S.input} placeholder={t.headline} value={form.headline} onChange={set("headline")} required />
              <textarea style={{ ...S.input, minHeight: 110 }} placeholder={t.details}
                value={form.details} onChange={set("details")} required />
              <label style={S.label}>{t.photo}</label>
              <input style={S.input} type="file" accept="image/*"
                onChange={async (e) => {
                  const f = e.target.files[0];
                  if (f) setPhoto(await resizePhoto(f));
                }} />
              {photo && <img src={photo} alt="" style={S.preview} />}
              <button style={S.primary} disabled={busy}>{busy ? t.sending : t.submit}</button>
            </form>
          )}
        </section>
      )}

      {tab === 2 && (
        <section>
          {!user && <p style={S.center}>{t.needLogin}</p>}
          {user && myPosts === null && <p style={S.center}>{t.loading}</p>}
          {user && myPosts && myPosts.length === 0 && <p style={S.center}>{t.myEmpty}</p>}
          {user && myPosts && myPosts.map((p) =>
            card(p, <p style={S.statusChip}>{t.status[p.status]}</p>)
          )}
        </section>
      )}

      {tab === 3 && (
        <section style={S.panel}>
          {!admin ? (
            <>
              <h2 style={S.h2}>{t.adminTitle}</h2>
              <input style={S.input} type="password" placeholder={t.adminPass}
                value={adminPass} onChange={(e) => setAdminPass(e.target.value)} />
              <button style={S.primary} disabled={busy} onClick={adminLogin}>{t.adminLogin}</button>
            </>
          ) : (
            <>
              <h2 style={S.h2}>{t.pendingList} ({admin.pending.length})</h2>
              {admin.pending.length === 0 && <p style={S.center}>{t.noPending}</p>}
              {admin.pending.map((p) =>
                card(p, (
                  <div style={S.row}>
                    <span style={S.meta}>📱 {p.user_mobile}</span>
                    <button style={S.approve} onClick={() => adminAct("approve", p.id)}>{t.approve}</button>
                    <button style={S.reject} onClick={() => adminAct("reject", p.id)}>{t.reject}</button>
                  </div>
                ))
              )}
              <h2 style={S.h2}>{t.approvedList} ({admin.approved.length})</h2>
              {admin.approved.map((p) =>
                card(p, (
                  <div style={S.row}>
                    <span style={S.meta}>📱 {p.user_mobile}</span>
                    <button style={S.reject} onClick={() => adminAct("delete", p.id)}>{t.del}</button>
                  </div>
                ))
              )}
            </>
          )}
        </section>
      )}

      <footer style={S.footer}>
        SDS LIVE — Sidhnath De Sewadar • Contact Us For Live Telecast 9878712618
      </footer>
    </main>
  );
}

const S = {
  main: { fontFamily: "system-ui, Arial, sans-serif", background: "#fff8ec", minHeight: "100vh", margin: 0, paddingBottom: 40 },
  header: { background: "linear-gradient(135deg,#5d0f0f,#8f1d1d)", color: "#fff", textAlign: "center", padding: "22px 16px 18px" },
  homeLink: { color: "#ffd98a", textDecoration: "none", fontWeight: 700, display: "block", textAlign: "left", maxWidth: 760, margin: "0 auto" },
  h1: { margin: "8px 0 2px", fontSize: "2rem", color: "#ffd98a" },
  sub: { margin: 0, opacity: 0.95 },
  langRow: { display: "flex", gap: 8, justifyContent: "center", marginTop: 14, flexWrap: "wrap" },
  langBtn: { border: "1px solid #ffd98a", background: "transparent", color: "#ffd98a", padding: "7px 16px", borderRadius: 999, fontWeight: 700, cursor: "pointer", fontSize: "1rem" },
  langActive: { background: "#ffb300", color: "#3a1500", borderColor: "#ffb300" },
  note: { maxWidth: 760, margin: "16px auto 0", padding: "12px 16px", background: "#fff1d6", border: "1px solid #f0c36d", borderRadius: 12, color: "#6b3a00", textAlign: "center", width: "calc(100% - 32px)", boxSizing: "border-box" },
  tabs: { display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", margin: "18px 12px 6px" },
  tab: { border: "2px solid #8f1d1d", background: "#fff", color: "#8f1d1d", padding: "10px 18px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: "1rem" },
  tabActive: { background: "#c62828", color: "#fff" },
  msg: { maxWidth: 760, margin: "14px auto", padding: "12px 16px", background: "#e8f5e9", border: "1px solid #81c784", borderRadius: 12, textAlign: "center", width: "calc(100% - 32px)", boxSizing: "border-box" },
  center: { textAlign: "center", color: "#666", padding: 30 },
  card: { maxWidth: 760, margin: "18px auto", background: "#fff", borderRadius: 16, padding: 18, boxShadow: "0 2px 12px rgba(0,0,0,.12)", width: "calc(100% - 32px)", boxSizing: "border-box" },
  img: { width: "100%", borderRadius: 12, maxHeight: 420, objectFit: "cover" },
  badge: { display: "inline-block", background: "#c62828", color: "#fff", padding: "4px 12px", borderRadius: 999, fontWeight: 700, marginTop: 12, fontSize: ".9rem" },
  h3: { margin: "10px 0 6px", fontSize: "1.35rem", color: "#4a0d0d" },
  meta: { color: "#7a4a00", margin: "4px 0", fontWeight: 600 },
  details: { color: "#333", lineHeight: 1.6, whiteSpace: "pre-wrap" },
  panel: { maxWidth: 560, margin: "18px auto", background: "#fff", borderRadius: 16, padding: 22, boxShadow: "0 2px 12px rgba(0,0,0,.12)", width: "calc(100% - 32px)", boxSizing: "border-box" },
  h2: { color: "#8f1d1d", marginTop: 8 },
  input: { display: "block", width: "100%", padding: "13px 14px", margin: "10px 0", border: "1.5px solid #d8b98a", borderRadius: 10, fontSize: "1rem", boxSizing: "border-box", background: "#fffdf7" },
  label: { fontWeight: 700, color: "#6b3a00" },
  primary: { display: "block", width: "100%", padding: 14, margin: "12px 0 8px", background: "#c62828", color: "#fff", border: 0, borderRadius: 999, fontWeight: 900, fontSize: "1.05rem", cursor: "pointer" },
  secondary: { display: "block", width: "100%", padding: 14, background: "#ffb300", color: "#3a1500", border: 0, borderRadius: 999, fontWeight: 900, fontSize: "1.05rem", cursor: "pointer" },
  hello: { fontWeight: 700, color: "#4a0d0d" },
  linkBtn: { background: "none", border: 0, color: "#c62828", fontWeight: 800, cursor: "pointer", textDecoration: "underline" },
  preview: { width: "100%", borderRadius: 12, margin: "8px 0" },
  statusChip: { display: "inline-block", background: "#fff1d6", border: "1px solid #f0c36d", padding: "5px 14px", borderRadius: 999, fontWeight: 800, color: "#6b3a00" },
  row: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginTop: 10 },
  approve: { background: "#2e7d32", color: "#fff", border: 0, padding: "10px 18px", borderRadius: 999, fontWeight: 800, cursor: "pointer" },
  reject: { background: "#fff", color: "#c62828", border: "2px solid #c62828", padding: "9px 18px", borderRadius: 999, fontWeight: 800, cursor: "pointer" },
  footer: { textAlign: "center", color: "#8a6a3a", marginTop: 34, padding: "0 16px", fontWeight: 600 },
};
