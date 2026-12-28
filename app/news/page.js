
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
    home: "← Homepage", searchPh: "🔍 ਖ਼ਬਰ ਲੱਭੋ — ਸਿਰਲੇਖ, ਜਗ੍ਹਾ, ਆਯੋਜਕ…", allTypes: "ਸਾਰੀਆਂ ਕਿਸਮਾਂ", noResult: "ਇਸ search ਨਾਲ ਕੋਈ ਖ਼ਬਰ ਨਹੀਂ ਮਿਲੀ।", prev: "← ਪਿਛਲਾ", next: "ਅਗਲਾ →", clear: "ਸਾਫ਼ ਕਰੋ", readMore: "ਪੂਰੀ ਖ਼ਬਰ ਪੜ੍ਹੋ", mukh: "⭐ ਮੁੱਖ ਖ਼ਬਰ", aaj: "📅 ਅੱਜ ਦੇ ਪ੍ਰੋਗਰਾਮ", aun: "📅 ਆਉਣ ਵਾਲੇ ਪ੍ਰੋਗਰਾਮ", allNews: "📰 ਸਾਰੀਆਂ ਖ਼ਬਰਾਂ", close: "ਬੰਦ ਕਰੋ",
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
    home: "← Homepage", searchPh: "🔍 खबर खोजें — शीर्षक, जगह, आयोजक…", allTypes: "सभी प्रकार", noResult: "इस search से कोई खबर नहीं मिली।", prev: "← पिछला", next: "अगला →", clear: "साफ़ करें", readMore: "पूरी खबर पढ़ें", mukh: "⭐ मुख्य खबर", aaj: "📅 आज के कार्यक्रम", aun: "📅 आने वाले कार्यक्रम", allNews: "📰 सभी खबरें", close: "बंद करें",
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
    home: "← Homepage", searchPh: "🔍 Search news — headline, place, organiser…", allTypes: "All types", noResult: "No news found for this search.", prev: "← Previous", next: "Next →", clear: "Clear", readMore: "Read More", mukh: "⭐ Featured News", aaj: "📅 Today's Programmes", aun: "📅 Upcoming Programmes", allNews: "📰 All News", close: "Close",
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
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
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

  const PER_PAGE = 12;
  const filtered = (posts || []).filter((p) => {
    if (typeFilter && p.programme_type !== typeFilter) return false;
    if (dateFilter && p.programme_date !== dateFilter) return false;
    if (query.trim()) {
      const hay = [p.headline, p.place, p.organiser, p.details, p.programme_type].join(" ").toLowerCase();
      if (!hay.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pagePosts = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);
  const filterActive = !!(query || typeFilter || dateFilter);
  const todayStr = new Date().toLocaleDateString("en-CA");
  const featured = posts && posts.length ? posts[0] : null;
  const todayPosts = (posts || []).filter((p) => p.programme_date === todayStr);
  const upcomingPosts = (posts || []).filter((p) => p.programme_date && p.programme_date > todayStr)
    .sort((a, b) => a.programme_date.localeCompare(b.programme_date)).slice(0, 6);
  const dayPosts = todayPosts.length ? todayPosts : upcomingPosts;
  const shareRow = (p, small) => {
    const newsUrl = "https://www.sidhnathdesewadar.com/news/" + encodeURIComponent(p.id);
    const st = (bg) => ({ background: bg, color: "#fff", padding: small ? "7px 10px" : "11px 16px", borderRadius: 8, textDecoration: "none", fontWeight: "bold", border: "none", cursor: "pointer", fontSize: small ? ".82rem" : "1rem" });
    return (
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
        <a href={`https://wa.me/?text=${encodeURIComponent(p.headline + "\n" + newsUrl)}`} target="_blank" rel="noopener noreferrer" style={st("#25D366")}>WhatsApp</a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(newsUrl)}`} target="_blank" rel="noopener noreferrer" style={st("#1877F2")}>Facebook</a>
        <button type="button" style={st("#444")} onClick={() => {
          if (navigator.share) navigator.share({ title: p.headline, url: newsUrl }).catch(() => {});
          else { navigator.clipboard.writeText(p.headline + "\n" + newsUrl); alert("News copied!"); }
        }}>Share</button>
      </div>
    );
  };
  const newsCard = (p) => (
    <article key={p.id} className="np-card">
      {p.photo ? <img src={p.photo} alt="" className="np-img" /> :
        <div className="np-img np-grad">{p.programme_type}</div>}
      <div className="np-body">
        <div style={S.badge}>{p.programme_type}</div>
        <h3 className="np-h3">{p.headline}</h3>
        <p style={S.meta}>{p.programme_date && <>📅 {p.programme_date} </>}📍 {p.place}</p>
        <p className="np-summary">{p.details}</p>
        <button type="button" className="np-read" onClick={() => setSelected(p)}>{t.readMore}</button>
        {shareRow(p, true)}
      </div>
    </article>
  );

  const card = (p, extra) => {
    const newsUrl =
      "https://www.sidhnathdesewadar.com/news/" + encodeURIComponent(p.id);

    return (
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
            href={`https://wa.me/?text=${encodeURIComponent(
  p.headline + "\n" + newsUrl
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
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(newsUrl)}`}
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
              if (navigator.share) {
                navigator.share({
                  title: p.headline,
                  url: newsUrl
                }).catch(() => {});
              } else {
                navigator.clipboard.writeText(p.headline + "\n" + newsUrl);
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
  };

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
          {posts && posts.length > 0 && (
            <div style={S.filterBox}>
              <input style={S.input} placeholder={t.searchPh} value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
              <div style={S.filterRow}>
                <select style={{ ...S.input, flex: 1, margin: 0 }} value={typeFilter}
                  onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}>
                  <option value="">{t.allTypes}</option>
                  {TYPES.map((x) => <option key={x} value={x}>{x}</option>)}
                </select>
                <input style={{ ...S.input, flex: 1, margin: 0 }} type="date" value={dateFilter}
                  onChange={(e) => { setDateFilter(e.target.value); setPage(1); }} />
                {(query || typeFilter || dateFilter) && (
                  <button type="button" style={S.clearBtn}
                    onClick={() => { setQuery(""); setTypeFilter(""); setDateFilter(""); setPage(1); }}>
                    {t.clear}
                  </button>
                )}
              </div>
            </div>
          )}
          {posts && posts.length > 0 && filtered.length === 0 && <p style={S.center}>{t.noResult}</p>}
          {!filterActive && featured && (
            <div className="np-wrap">
              <h2 style={S.h2}>{t.mukh}</h2>
              <article className="np-featured">
                {featured.photo ? <img src={featured.photo} alt="" className="np-fimg" /> :
                  <div className="np-fimg np-grad">{featured.programme_type}</div>}
                <div className="np-body">
                  <div style={S.badge}>{featured.programme_type}</div>
                  <h3 className="np-fh3">{featured.headline}</h3>
                  <p style={S.meta}>{featured.programme_date && <>📅 {featured.programme_date} </>}📍 {featured.place} 🙏 {featured.organiser}</p>
                  <p className="np-summary">{featured.details}</p>
                  <button type="button" className="np-read" onClick={() => setSelected(featured)}>{t.readMore}</button>
                  {shareRow(featured, false)}
                </div>
              </article>
              {dayPosts.length > 0 && (<>
                <h2 style={S.h2}>{todayPosts.length ? t.aaj : t.aun}</h2>
                <div className="np-grid">{dayPosts.map((p) => newsCard(p))}</div>
              </>)}
              <h2 style={S.h2}>{t.allNews}</h2>
            </div>
          )}
          <div className="np-grid np-wrap">{pagePosts.map((p) => newsCard(p))}</div>
          {totalPages > 1 && (
            <div style={S.pager}>
              <button type="button" style={S.pageBtn} disabled={safePage <= 1}
                onClick={() => setPage(safePage - 1)}>{t.prev}</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button key={n} type="button" onClick={() => setPage(n)}
                  style={{ ...S.pageBtn, ...(n === safePage ? S.pageActive : {}) }}>{n}</button>
              ))}
              <button type="button" style={S.pageBtn} disabled={safePage >= totalPages}
                onClick={() => setPage(safePage + 1)}>{t.next}</button>
            </div>
          )}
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

      {selected && (
        <div className="np-overlay" onClick={() => setSelected(null)}>
          <div className="np-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="np-close" onClick={() => setSelected(null)}>✕ {t.close}</button>
            {selected.photo && <img src={selected.photo} alt="" style={S.img} />}
            <div style={S.badge}>{selected.programme_type}</div>
            <h3 style={S.h3}>{selected.headline}</h3>
            <p style={S.meta}>{selected.programme_date && <>📅 {t.date}: {selected.programme_date} </>}📍 {t.place}: {selected.place} 🙏 {t.organiser}: {selected.organiser}</p>
            <p style={S.details}>{selected.details}</p>
            {shareRow(selected, false)}
          </div>
        </div>
      )}
      <style>{`
        .np-wrap{max-width:1120px;margin:0 auto;padding:0 16px;box-sizing:border-box}
        .np-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:14px}
        .np-card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.12);display:flex;flex-direction:column}
        .np-img{width:100%;height:160px;object-fit:cover;display:block}
        .np-grad{background:linear-gradient(135deg,#8f1d1d,#ef6c00);color:#ffd98a;display:flex;align-items:center;justify-content:center;font-weight:900;text-align:center;padding:12px;box-sizing:border-box}
        .np-body{padding:14px}
        .np-h3{margin:8px 0 4px;font-size:1.08rem;color:#4a0d0d;line-height:1.35}
        .np-summary{color:#333;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:6px 0}
        .np-read{width:100%;padding:11px;background:#c62828;color:#fff;border:0;border-radius:999px;font-weight:900;cursor:pointer;margin-top:8px}
        .np-featured{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.15)}
        .np-fimg{width:100%;height:340px;object-fit:cover;display:block}
        .np-fh3{margin:10px 0 6px;font-size:1.7rem;color:#4a0d0d;line-height:1.3}
        .np-overlay{position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:999;overflow:auto;padding:18px 12px;box-sizing:border-box}
        .np-modal{max-width:720px;margin:20px auto;background:#fff;border-radius:16px;padding:20px;box-sizing:border-box}
        .np-close{float:right;background:#c62828;color:#fff;border:0;padding:9px 16px;border-radius:999px;font-weight:900;cursor:pointer}
        @media(max-width:900px){.np-grid{grid-template-columns:repeat(2,1fr)}.np-fimg{height:230px}.np-fh3{font-size:1.35rem}}
        @media(max-width:480px){.np-grid{gap:10px}.np-img{height:110px}.np-h3{font-size:.98rem}}
      `}</style>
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
  filterBox: { maxWidth: 760, margin: "18px auto 0", background: "#fff", borderRadius: 16, padding: 16, boxShadow: "0 2px 12px rgba(0,0,0,.12)", width: "calc(100% - 32px)", boxSizing: "border-box" },
  filterRow: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" },
  clearBtn: { padding: "12px 16px", background: "#ffb300", color: "#3a1500", border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer" },
  pager: { display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", margin: "22px 12px" },
  pageBtn: { padding: "10px 16px", background: "#fff", color: "#8f1d1d", border: "2px solid #8f1d1d", borderRadius: 999, fontWeight: 800, cursor: "pointer" },
  pageActive: { background: "#c62828", color: "#fff" },
  statusChip: { display: "inline-block", background: "#fff1d6", border: "1px solid #f0c36d", padding: "5px 14px", borderRadius: 999, fontWeight: 800, color: "#6b3a00" },
  row: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginTop: 10 },
  approve: { background: "#2e7d32", color: "#fff", border: 0, padding: "10px 18px", borderRadius: 999, fontWeight: 800, cursor: "pointer" },
  reject: { background: "#fff", color: "#c62828", border: "2px solid #c62828", padding: "9px 18px", borderRadius: 999, fontWeight: 800, cursor: "pointer" },
  footer: { textAlign: "center", color: "#8a6a3a", marginTop: 34, padding: "0 16px", fontWeight: 600 },
};
