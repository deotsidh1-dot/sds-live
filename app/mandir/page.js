"use client";
import { useEffect, useState } from "react";

const CATEGORIES = ["Baba Balak Nath", "Mata Rani", "Shiv", "Krishna", "Hanuman", "Gurdwara", "Hor"];
function shareUrl(p){ return "https://www.sidhnathdesewadar.com/mandir?mandir=" + p.id; }
function waShare(p){ const t = p.name + (p.city ? " • " + p.city : "") + "\n" + shareUrl(p); return "https://wa.me/?text=" + encodeURIComponent(t); }
function fbShare(p){ return "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(shareUrl(p)); }
function mapsUrl(p){
  if (p.maps_link) return p.maps_link;
  const q = [p.name, p.location, p.city].filter(Boolean).join(", ");
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const max = 1200;
      let w = img.width, h = img.height;
      if (w > max || h > max) { const s = max / Math.max(w, h); w = Math.round(w * s); h = Math.round(h * s); }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      let quality = 0.8;
      let data = canvas.toDataURL("image/jpeg", quality);
      while (data.length > 400000 && quality > 0.4) { quality -= 0.1; data = canvas.toDataURL("image/jpeg", quality); }
      resolve(data);
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function MandirPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [city, setCity] = useState("All");
  const [detail, setDetail] = useState(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [form, setForm] = useState({ name: "", category: "Baba Balak Nath", city: "", location: "", maps_link: "", history: "", timings: "", special_day: "", youtube_link: "", submitter_name: "", mobile: "" });
  const [previews, setPreviews] = useState([]);
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [token, setToken] = useState("");
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [adminMsg, setAdminMsg] = useState("");

  async function loadPosts() {
    try {
      const r = await fetch("/api/mandir");
      const d = await r.json();
      const list = d.posts || [];
      setPosts(list);
      try {
        const mid = new URLSearchParams(window.location.search).get("mandir");
        if (mid) { const f = list.find((x) => String(x.id) === String(mid)); if (f) { setDetail(f); setPhotoIdx(0); } }
      } catch {}
    } catch { setPosts([]); }
    setLoading(false);
  }
  useEffect(() => { loadPosts(); }, []);

  const cities = [...new Set(posts.map((p) => p.city).filter(Boolean))].sort();
  const filtered = posts.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (city === "All" || p.city === city) &&
    (search.trim() === "" || (p.name + " " + p.city + " " + (p.location || "")).toLowerCase().includes(search.trim().toLowerCase()))
  );

  async function onPhotos(e) {
    const files = [...e.target.files].slice(0, 8);
    const out = [];
    for (const f of files) { try { out.push(await compressPhoto(f)); } catch {} }
    setPreviews(out);
  }

  async function submit(e) {
    e.preventDefault();
    if (!previews.length) { setMsg("Ghato-ghat 1 main photo chuno."); return; }
    setSending(true); setMsg("");
    try {
      const r = await fetch("/api/mandir", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, photos: previews }) });
      const d = await r.json();
      if (!r.ok) setMsg(d.error || "Save nahi hoya.");
      else { setMsg("Dhannwad! Admin approve ton baad mandir website te dikhega."); setPreviews([]); setForm({ name: "", category: "Baba Balak Nath", city: "", location: "", maps_link: "", history: "", timings: "", special_day: "", youtube_link: "", submitter_name: "", mobile: "" }); }
    } catch { setMsg("Save nahi hoya. Dobara try karo."); }
    setSending(false);
  }

  async function adminCall(body) {
    const r = await fetch("/api/mandir/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return { ok: r.ok, d: await r.json() };
  }
  async function adminLogin() {
    const { ok, d } = await adminCall({ action: "login", password: adminPass });
    if (!ok) { setAdminMsg(d.error || "Login nahi hoya."); return; }
    setToken(d.token); setAdminMsg("");
    const res = await adminCall({ action: "list", token: d.token });
    if (res.ok) { setPending(res.d.pending || []); setApproved(res.d.approved || []); }
  }
  async function adminAction(action, id) {
    const { ok, d } = await adminCall({ action, id, token });
    if (!ok) { setAdminMsg(d.error || "Nahi hoya."); return; }
    const res = await adminCall({ action: "list", token });
    if (res.ok) { setPending(res.d.pending || []); setApproved(res.d.approved || []); }
    loadPosts();
  }

  const input = { width: "100%", padding: 10, margin: "4px 0 10px", borderRadius: 8, border: "1px solid #ccc", fontSize: 16 };
  const chip = (active) => ({ padding: "6px 14px", borderRadius: 20, border: "1px solid #7b1e1e", background: active ? "#7b1e1e" : "#fff", color: active ? "#fff" : "#7b1e1e", cursor: "pointer", fontSize: 14 });

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#fff8ee", minHeight: "100vh", color: "#2b1a1a" }}>
      <header style={{ background: "linear-gradient(135deg,#5c0e0e,#7b1e1e,#b34700)", color: "#fff", padding: "22px 16px", textAlign: "center" }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>🛕 ਧਾਰਮਿਕ ਸਥਾਨ / ਮੰਦਰ</h1>
        <p style={{ margin: "6px 0 0" }}>SDS LIVE — Sidhnath De Sewadar</p>
        <p style={{ marginTop: 10 }}>
          <a href="/" style={{ color: "#ffd98a", margin: "0 8px" }}>Home</a>
          <a href="/news" style={{ color: "#ffd98a", margin: "0 8px" }}>NEWS</a>
          <a href="/aarti" style={{ color: "#ffd98a", margin: "0 8px" }}>AARTI</a>
          <a href="/gallery" style={{ color: "#ffd98a", margin: "0 8px" }}>GALLERY</a>
        </p>
      </header>

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
        <input style={input} placeholder="ਮੰਦਰ ਦਾ ਨਾਮ ਲੱਭੋ / Search mandir..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select style={input} value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="All">ਸਾਰੇ ਸ਼ਹਿਰ / All Cities</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "8px 0 16px" }}>
          <button style={chip(cat === "All")} onClick={() => setCat("All")}>ਸਾਰੇ</button>
          {CATEGORIES.map((c) => <button key={c} style={chip(cat === c)} onClick={() => setCat(c)}>{c}</button>)}
        </div>

        {loading ? <p>Load ho reha hai...</p> : filtered.length === 0 ? <p>Koi mandir nahi labha.</p> : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16 }}>
            {filtered.map((p) => (
              <article key={p.id} style={{ background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,.12)" }}>
                <button onClick={() => { setDetail(p); setPhotoIdx(0); }} style={{ border: 0, padding: 0, width: "100%", cursor: "pointer", background: "none", textAlign: "left" }}>
                  {p.photos && p.photos[0] ? <img src={p.photos[0]} alt={p.name} style={{ width: "100%", height: 180, objectFit: "cover", display: "block" }} /> : <div style={{ height: 180, background: "linear-gradient(135deg,#b34700,#7b1e1e)" }} />}
                  <div style={{ padding: 12 }}>
                    <strong style={{ fontSize: 17 }}>{p.name}</strong>
                    <div style={{ color: "#666", marginTop: 4 }}>📍 {p.city} • {p.category}</div>
                    {p.timings ? <div style={{ color: "#666" }}>🕐 {p.timings}</div> : null}
                  </div>
                </button>
                <div style={{ display: "flex", gap: 8, padding: "0 12px 12px" }}>
                  <a href={waShare(p)} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: "center", background: "#25d366", color: "#fff", padding: 8, borderRadius: 8, textDecoration: "none", fontWeight: 600 }}>WhatsApp Share</a>
                  <a href={fbShare(p)} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: "center", background: "#1877f2", color: "#fff", padding: 8, borderRadius: 8, textDecoration: "none", fontWeight: 600 }}>Facebook Share</a>
                </div>
              </article>
            ))}
          </div>
        )}

        <section style={{ background: "#fff", borderRadius: 14, padding: 18, marginTop: 28, boxShadow: "0 2px 10px rgba(0,0,0,.1)" }}>
          <h2 style={{ marginTop: 0 }}>🙏 ਆਪਣਾ ਮੰਦਰ Add ਕਰੋ</h2>
          <p>Details bharo — Admin approve ton baad hi website te live hovega.</p>
          <form onSubmit={submit}>
            <label>Mandir da naam *</label>
            <input style={input} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <label>Category</label>
            <select style={input} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <label>Shehar / City *</label>
            <input style={input} required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <label>Location / Pata</label>
            <input style={input} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Mohalla, gali, landmark" />
            <label>Google Maps link (je hai)</label>
            <input style={input} value={form.maps_link} onChange={(e) => setForm({ ...form, maps_link: e.target.value })} placeholder="Maps kholo → Share → link copy karke paste karo" />
            <label>Mandir di history</label>
            <textarea style={{ ...input, minHeight: 100 }} value={form.history} onChange={(e) => setForm({ ...form, history: e.target.value })} />
            <label>Darshan / Aarti time</label>
            <input style={input} value={form.timings} onChange={(e) => setForm({ ...form, timings: e.target.value })} placeholder="Subah 5–12, Shaam 4–9" />
            <label>Khaas din / Mela</label>
            <input style={input} value={form.special_day} onChange={(e) => setForm({ ...form, special_day: e.target.value })} />
            <label>YouTube video link (sirf je hai — link paoge taan hi video button dikhega)</label>
            <input style={input} value={form.youtube_link} onChange={(e) => setForm({ ...form, youtube_link: e.target.value })} />
            <label>Photo chuno — pehli main photo, kul 8 tak (main + 7) *</label>
            <input style={input} type="file" accept="image/*" multiple onChange={onPhotos} />
            {previews.length ? <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>{previews.map((src, i) => <img key={i} src={src} alt="" style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8, border: i === 0 ? "3px solid #b34700" : "1px solid #ccc" }} />)}</div> : null}
            <label>Tuhada naam</label>
            <input style={input} value={form.submitter_name} onChange={(e) => setForm({ ...form, submitter_name: e.target.value })} />
            <label>Mobile number *</label>
            <input style={input} required inputMode="numeric" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
            {msg ? <p style={{ fontWeight: 600 }}>{msg}</p> : null}
            <button disabled={sending} style={{ width: "100%", padding: 13, border: 0, borderRadius: 10, background: "#7b1e1e", color: "#fff", fontSize: 17, fontWeight: 700, cursor: "pointer" }}>{sending ? "Bhej reha hai..." : "Mandir Bhejo"}</button>
          </form>
        </section>

        <section style={{ background: "#fff", borderRadius: 14, padding: 18, marginTop: 20, boxShadow: "0 2px 10px rgba(0,0,0,.1)" }}>
          <h2 style={{ marginTop: 0 }}>Admin</h2>
          {!token ? (
            <div>
              <input style={input} type="password" placeholder="Admin password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} />
              <button onClick={adminLogin} style={{ padding: "10px 22px", border: 0, borderRadius: 8, background: "#b34700", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Login</button>
            </div>
          ) : (
            <div>
              <h3>Approve hon wale ({pending.length})</h3>
              {pending.map((p) => (
                <div key={p.id} style={{ borderTop: "1px solid #eee", padding: "10px 0" }}>
                  <strong>{p.name}</strong> — {p.city} • {p.category} • {p.mobile}
                  {p.photos && p.photos[0] ? <div><img src={p.photos[0]} alt="" style={{ width: 140, height: 100, objectFit: "cover", borderRadius: 8, marginTop: 6 }} /></div> : null}
                  <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                    <button onClick={() => adminAction("approve", p.id)} style={{ padding: "8px 16px", border: 0, borderRadius: 8, background: "#1e7b34", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Approve</button>
                    <button onClick={() => adminAction("reject", p.id)} style={{ padding: "8px 16px", border: 0, borderRadius: 8, background: "#c0392b", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Reject</button>
                    <button onClick={() => adminAction("delete", p.id)} style={{ padding: "8px 16px", border: 0, borderRadius: 8, background: "#555", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Delete</button>
                  </div>
                </div>
              ))}
              <h3>Publish hoye ({approved.length})</h3>
              {approved.map((p) => (
                <div key={p.id} style={{ borderTop: "1px solid #eee", padding: "8px 0", display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span><strong>{p.name}</strong> — {p.city}</span>
                  <button onClick={() => adminAction("delete", p.id)} style={{ padding: "6px 14px", border: 0, borderRadius: 8, background: "#555", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Delete</button>
                </div>
              ))}
            </div>
          )}
          {adminMsg ? <p style={{ fontWeight: 600 }}>{adminMsg}</p> : null}
        </section>
      </main>

      {detail ? (
        <div onClick={() => setDetail(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.72)", zIndex: 50, overflowY: "auto", padding: 14 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", maxWidth: 720, margin: "24px auto", borderRadius: 16, overflow: "hidden" }}>
            {detail.photos && detail.photos[photoIdx] ? <img src={detail.photos[photoIdx]} alt={detail.name} style={{ width: "100%", maxHeight: 420, objectFit: "cover", display: "block" }} /> : null}
            {detail.photos && detail.photos.length > 1 ? (
              <div style={{ display: "flex", gap: 8, padding: 10, overflowX: "auto" }}>
                {detail.photos.map((src, i) => <img key={i} src={src} alt="" onClick={() => setPhotoIdx(i)} style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 8, cursor: "pointer", border: i === photoIdx ? "3px solid #b34700" : "1px solid #ccc" }} />)}
              </div>
            ) : null}
            <div style={{ padding: 18 }}>
              <h2 style={{ margin: "0 0 6px" }}>{detail.name}</h2>
              <p style={{ margin: "4px 0", color: "#555" }}>📍 {detail.city}{detail.location ? " • " + detail.location : ""} • {detail.category}</p>
              {detail.timings ? <p style={{ margin: "4px 0" }}>🕐 <strong>Time:</strong> {detail.timings}</p> : null}
              {detail.special_day ? <p style={{ margin: "4px 0" }}>⭐ <strong>Khaas din:</strong> {detail.special_day}</p> : null}
              {detail.history ? <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{detail.history}</p> : null}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
                <a href={mapsUrl(detail)} target="_blank" rel="noreferrer" style={{ flex: 1, minWidth: 140, textAlign: "center", background: "#1e7b34", color: "#fff", padding: 11, borderRadius: 9, textDecoration: "none", fontWeight: 700 }}>🧭 Rasta Dekho</a>
                {detail.youtube_link ? <a href={detail.youtube_link} target="_blank" rel="noreferrer" style={{ flex: 1, minWidth: 140, textAlign: "center", background: "#cc0000", color: "#fff", padding: 11, borderRadius: 9, textDecoration: "none", fontWeight: 700 }}>▶ YouTube Video</a> : null}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <a href={waShare(detail)} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: "center", background: "#25d366", color: "#fff", padding: 10, borderRadius: 9, textDecoration: "none", fontWeight: 700 }}>WhatsApp Share</a>
                <a href={fbShare(detail)} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: "center", background: "#1877f2", color: "#fff", padding: 10, borderRadius: 9, textDecoration: "none", fontWeight: 700 }}>Facebook Share</a>
              </div>
              <button onClick={() => setDetail(null)} style={{ width: "100%", marginTop: 14, padding: 11, border: 0, borderRadius: 9, background: "#7b1e1e", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Band Karo</button>
            </div>
          </div>
        </div>
      ) : null}

      <footer style={{ textAlign: "center", padding: 20, color: "#7b1e1e", fontWeight: 600 }}>SDS LIVE — Sidhnath De Sewadar • 9878712618</footer>
    </div>
  );
}
