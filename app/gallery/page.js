"use client";
import { useEffect, useState } from "react";

const CATEGORIES = ["Chowki", "Jagran", "Bhajan/Kirtan", "Katha", "Langar", "Other"];
function shareUrl(post){ return "https://www.sidhnathdesewadar.com/gallery?photo=" + post.id; }
function waShare(post){ const t = post.title + (post.place ? " • " + post.place : "") + (post.programme_date ? " • " + post.programme_date : "") + "\n" + shareUrl(post); return "https://wa.me/?text=" + encodeURIComponent(t); }
function fbShare(post){ return "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(shareUrl(post)); }

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const max = 1200;
      let w = img.width, h = img.height;
      if (w > max || h > max) {
        const s = max / Math.max(w, h);
        w = Math.round(w * s); h = Math.round(h * s);
      }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      let quality = 0.8;
      let data = canvas.toDataURL("image/jpeg", quality);
      while (data.length > 400000 && quality > 0.4) {
        quality -= 0.1;
        data = canvas.toDataURL("image/jpeg", quality);
      }
      resolve(data);
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function GalleryPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [lightbox, setLightbox] = useState(null); // {post, index}
  const [form, setForm] = useState({ name: "", mobile: "", title: "", category: "Chowki", place: "", programme_date: "" });
  const [previews, setPreviews] = useState([]);
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [adminToken, setAdminToken] = useState("");
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [adminMsg, setAdminMsg] = useState("");

  async function loadPosts() {
    try {
      const r = await fetch("/api/gallery");
      const d = await r.json();
      const list = d.posts || [];
      setPosts(list);
      try {
        const pid = new URLSearchParams(window.location.search).get("photo");
        if (pid) { const found = list.find((x) => String(x.id) === String(pid)); if (found && found.photos && found.photos.length) setLightbox({ post: found, index: 0 }); }
      } catch {}
    } catch { setPosts([]); }
    setLoading(false);
  }
  useEffect(() => { loadPosts(); }, []);

  const pinnedPosts = posts.filter((p) => p.pinned);
  const filtering = search.trim() !== "" || cat !== "All" || dateFilter !== "";
  const filtered = posts.filter((p) => {
    if (!filtering && p.pinned) return false;
    if (dateFilter && p.programme_date !== dateFilter) return false;
    if (cat !== "All" && p.category !== cat) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (p.title + " " + (p.place || "")).toLowerCase().includes(q);
  });

  async function onFiles(e) {
    const files = Array.from(e.target.files || []).slice(0, 10);
    if ((e.target.files || []).length > 10) setMsg("Ik vaari 10 photo tak hi. Pehliyan 10 layian ne.");
    const out = [];
    for (const f of files) {
      try { out.push(await compressPhoto(f)); } catch {}
    }
    setPreviews(out);
  }

  async function submit(e) {
    e.preventDefault();
    if (previews.length < 1) { setMsg("Ghato-ghat 1 photo chuno."); return; }
    setSending(true); setMsg("");
    try {
      const r = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, photos: previews }),
      });
      const d = await r.json();
      if (!r.ok) setMsg(d.error || "Save nahi hoya.");
      else {
        setMsg("Dhannvaad! Tuhadiyan photoan bhej ditiyan ne. Admin approve karan ton baad gallery vich dikhangiyan.");
        setForm({ name: "", mobile: "", title: "", category: "Chowki", place: "", programme_date: "" });
        setPreviews([]);
      }
    } catch { setMsg("Save nahi hoya. Dobara try karo."); }
    setSending(false);
  }

  async function adminCall(body) {
    const r = await fetch("/api/gallery/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return { ok: r.ok, data: await r.json() };
  }

  async function adminLogin(e) {
    e.preventDefault();
    const { ok, data } = await adminCall({ action: "login", password: adminPass });
    if (!ok) { setAdminMsg(data.error || "Login nahi hoya."); return; }
    setAdminToken(data.token);
    const list = await adminCall({ action: "list", token: data.token });
    setPending(list.data.pending || []);
    setApproved(list.data.approved || []);
    setAdminMsg("");
  }

  async function adminAction(action, id) {
    await adminCall({ action, id, token: adminToken });
    const list = await adminCall({ action: "list", token: adminToken });
    setPending(list.data.pending || []);
    setApproved(list.data.approved || []);
    loadPosts();
  }

  function renderCard(p, isPinned) {
    return (
      <article key={p.id} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,.12)", border: isPinned ? "3px solid #ffb300" : "none" }}>
        {p.photos && p.photos[0] && (
          <img src={p.photos[0]} alt={p.title} onClick={() => setLightbox({ post: p, index: 0 })}
            style={{ width: "100%", height: 200, objectFit: "cover", cursor: "pointer", display: "block" }} />
        )}
        <div style={{ padding: 12 }}>
          <strong style={{ fontSize: 17 }}>{isPinned ? "📌 " : ""}{p.title}</strong>
          <div style={{ color: "#7a5a3a", fontSize: 14, marginTop: 4 }}>
            {p.category}{p.place ? " • " + p.place : ""}{p.programme_date ? " • " + p.programme_date : ""}
          </div>
          <div style={{ fontSize: 13, color: "#999", marginTop: 2 }}>{(p.photos || []).length} photo • photo te click karo vaddi dekhan layi</div>
          <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            <a href={waShare(p)} target="_blank" rel="noreferrer" style={{ background: "#25d366", color: "#fff", padding: "7px 14px", borderRadius: 999, fontWeight: 800, textDecoration: "none", fontSize: 14 }}>WhatsApp Share</a>
            <a href={fbShare(p)} target="_blank" rel="noreferrer" style={{ background: "#1877f2", color: "#fff", padding: "7px 14px", borderRadius: 999, fontWeight: 800, textDecoration: "none", fontSize: 14 }}>Facebook Share</a>
          </div>
        </div>
      </article>
    );
  }
  const inp = { width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #d8c3a5", fontSize: 16, boxSizing: "border-box" };
  const btn = { background: "#8e1b1b", color: "#fff", border: "none", padding: "11px 22px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 16 };

  return (
    <main style={{ minHeight: "100vh", background: "#fff8ec", fontFamily: "system-ui, sans-serif", color: "#3a1500" }}>
      <header style={{ background: "linear-gradient(135deg,#5d0d0d,#8e1b1b)", color: "#fff", padding: "28px 16px", textAlign: "center" }}>
        <div style={{ fontSize: 34 }}>📸</div>
        <h1 style={{ margin: "6px 0", fontSize: 30 }}>Photo Gallery</h1>
        <p style={{ margin: 0, color: "#ffe1b3" }}>SDS LIVE — Sidhnath De Sewadar • Program diyan photoan</p>
        <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/" style={{ background: "#ffb300", color: "#3a1500", padding: "8px 18px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>Home</a>
          <a href="/news" style={{ background: "#fff", color: "#8e1b1b", padding: "8px 18px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>NEWS</a>
          <a href="/aarti" style={{ background: "#fff", color: "#8e1b1b", padding: "8px 18px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>AARTI</a>
        </div>
      </header>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 14px" }}>
        <input style={inp} placeholder="Program da naam ja jagah labho..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12, flexWrap: "wrap" }}>
          <label style={{ fontSize: 14, color: "#7a5a3a", fontWeight: 700 }}>📅 Tareekh naal labho
            <input style={{ ...inp, width: "auto", marginLeft: 8 }} type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
          </label>
          {dateFilter && <button onClick={() => setDateFilter("")} style={{ ...btn, padding: "7px 16px", fontSize: 14, background: "#e8dcc8", color: "#5d0d0d" }}>Saari Tareekh</button>}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "14px 0" }}>
          {["All", ...CATEGORIES].map((c) => (
            <button key={c} onClick={() => setCat(c)} style={{ ...btn, padding: "7px 16px", fontSize: 14, background: cat === c ? "#ef6c00" : "#e8dcc8", color: cat === c ? "#fff" : "#5d0d0d" }}>
              {c === "All" ? "Saariyan" : c}
            </button>
          ))}
        </div>

        {!loading && !filtering && pinnedPosts.length > 0 && (
          <div style={{ marginBottom: 26 }}>
            <h2 style={{ margin: "6px 0 14px", color: "#8e1b1b" }}>⭐ Khaas Photo</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16 }}>
              {pinnedPosts.map((p) => renderCard(p, true))}
            </div>
          </div>
        )}
        {loading ? <p>Photoan load ho rahiyan ne...</p> :
          filtered.length === 0 ? <p>{filtering ? "Is search/filter naal koi photo nahi labhi." : "Haje koi photo nahi hai. Pehli photo tusi bhej sakde ho, thalle form hai."}</p> : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16 }}>
            {filtered.map((p) => renderCard(p, !!p.pinned))}
          </div>
        )}
      </section>

      <section style={{ maxWidth: 640, margin: "10px auto 30px", padding: "0 14px" }}>
        <form onSubmit={submit} style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 10px rgba(0,0,0,.12)", display: "grid", gap: 12 }}>
          <h2 style={{ margin: 0 }}>📤 Apne Program Diyan Photoan Bhejo</h2>
          <p style={{ margin: 0, color: "#7a5a3a" }}>Ik vaari 10 photo tak. Admin approve karan ton baad hi gallery vich dikhangiyan.</p>
          <input style={inp} placeholder="Tuhada naam" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input style={inp} placeholder="Mobile number (10 ank)" inputMode="numeric" required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
          <input style={inp} placeholder="Program da title *" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <select style={inp} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input style={inp} placeholder="Jagah / Pind / Shehar" value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} />
          <label style={{ fontSize: 14, color: "#7a5a3a" }}>Program di tareekh
            <input style={{ ...inp, marginTop: 4 }} type="date" value={form.programme_date} onChange={(e) => setForm({ ...form, programme_date: e.target.value })} />
          </label>
          <label style={{ fontSize: 14, color: "#7a5a3a" }}>Photoan chuno (10 tak) *
            <input style={{ ...inp, marginTop: 4 }} type="file" accept="image/*" multiple onChange={onFiles} />
          </label>
          {previews.length > 0 && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {previews.map((src, i) => <img key={i} src={src} alt="" style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 10 }} />)}
            </div>
          )}
          {msg && <p style={{ margin: 0, color: "#8e1b1b", fontWeight: 700 }}>{msg}</p>}
          <button style={btn} disabled={sending}>{sending ? "Bhej reha hai..." : "Photoan Bhejo"}</button>
        </form>
      </section>

      <section style={{ maxWidth: 900, margin: "0 auto 40px", padding: "0 14px" }}>
        <div style={{ background: "#fff3df", borderRadius: 16, padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>🔐 Admin</h2>
          {!adminToken ? (
            <form onSubmit={adminLogin} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <input style={{ ...inp, flex: 1, minWidth: 200 }} type="password" placeholder="Admin password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} />
              <button style={btn}>Login</button>
              {adminMsg && <p style={{ width: "100%", color: "#8e1b1b", fontWeight: 700 }}>{adminMsg}</p>}
            </form>
          ) : (
            <div>
              <h3>Approve hon waliyan ({pending.length})</h3>
              {pending.length === 0 && <p>Koi pending nahi hai.</p>}
              {pending.map((p) => (
                <div key={p.id} style={{ background: "#fff", borderRadius: 12, padding: 12, marginBottom: 12 }}>
                  <strong>{p.title}</strong>
                  <div style={{ fontSize: 14, color: "#7a5a3a" }}>{p.category} • {p.place} • {p.programme_date} • {p.name} • {p.mobile}</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "10px 0" }}>
                    {(p.photos || []).map((src, i) => (
                      <img key={i} src={src} alt="" onClick={() => setLightbox({ post: p, index: i })}
                        style={{ width: 90, height: 90, objectFit: "cover", borderRadius: 10, cursor: "pointer" }} />
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button style={{ ...btn, background: "#2e7d32", padding: "8px 18px" }} onClick={() => adminAction("approve", p.id)}>Approve</button>
                    <button style={{ ...btn, background: "#ef6c00", padding: "8px 18px" }} onClick={() => adminAction("reject", p.id)}>Reject</button>
                    <button style={{ ...btn, background: "#666", padding: "8px 18px" }} onClick={() => adminAction("delete", p.id)}>Delete</button>
                  </div>
                </div>
              ))}
              <h3>Publish hoyian ({approved.length})</h3>
              {approved.map((p) => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", borderRadius: 12, padding: "10px 12px", marginBottom: 8, gap: 10 }}>
                  <span><strong>{p.title}</strong> <span style={{ color: "#7a5a3a", fontSize: 14 }}>{p.place} {(p.photos || []).length} photo</span></span>
                  <span style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {p.pinned
                      ? <button style={{ ...btn, background: "#ef6c00", padding: "6px 14px", fontSize: 14 }} onClick={() => adminAction("unpin", p.id)}>📌 Unpin</button>
                      : <button style={{ ...btn, background: "#ffb300", color: "#3a1500", padding: "6px 14px", fontSize: 14 }} onClick={() => adminAction("pin", p.id)}>📌 Pin Khaas</button>}
                    <button style={{ ...btn, background: "#666", padding: "6px 14px", fontSize: 14 }} onClick={() => adminAction("delete", p.id)}>Delete</button>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer style={{ textAlign: "center", padding: "20px 14px 34px", color: "#7a5a3a" }}>
        SDS LIVE — Sidhnath De Sewadar • 9878712618
      </footer>

      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.92)", zIndex: 50, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <img src={lightbox.post.photos[lightbox.index]} alt={lightbox.post.title}
            style={{ maxWidth: "100%", maxHeight: "76vh", borderRadius: 12 }} onClick={(e) => e.stopPropagation()} />
          <div style={{ color: "#fff", textAlign: "center", marginTop: 12 }} onClick={(e) => e.stopPropagation()}>
            <strong style={{ fontSize: 19 }}>{lightbox.post.title}</strong>
            <div style={{ color: "#ffd9a0" }}>{lightbox.post.category}{lightbox.post.place ? " • " + lightbox.post.place : ""}{lightbox.post.programme_date ? " • " + lightbox.post.programme_date : ""}</div>
            <div style={{ marginTop: 10, display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={btn} onClick={() => setLightbox({ post: lightbox.post, index: (lightbox.index - 1 + lightbox.post.photos.length) % lightbox.post.photos.length })}>← Pichli</button>
              <span style={{ alignSelf: "center" }}>{lightbox.index + 1} / {lightbox.post.photos.length}</span>
              <button style={btn} onClick={() => setLightbox({ post: lightbox.post, index: (lightbox.index + 1) % lightbox.post.photos.length })}>Agli →</button>
              <button style={{ ...btn, background: "#666" }} onClick={() => setLightbox(null)}>Band Karo ✕</button>
            </div>
            <div style={{ marginTop: 10, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={waShare(lightbox.post)} target="_blank" rel="noreferrer" style={{ background: "#25d366", color: "#fff", padding: "9px 18px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>WhatsApp Share</a>
              <a href={fbShare(lightbox.post)} target="_blank" rel="noreferrer" style={{ background: "#1877f2", color: "#fff", padding: "9px 18px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>Facebook Share</a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
