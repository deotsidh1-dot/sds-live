"use client";
import { useEffect, useState } from "react";

const babaAarti = [
  "ॐ जय कलाधारी हरे, स्वामी जय पौणाहारी हरे,",
  "भक्त जनों की नैया, दस जनों की नैया भव से पार करे,",
  "ॐ जय कलाधारी हरे॥",
  "",
  "बालक उमर सुहानी, नाम बालक नाथा,",
  "अमर हुए शंकर से, सुन के अमर गाथा॥",
  "ॐ जय कलाधारी हरे॥",
  "",
  "शीश पे बाल सुनैहरी, गले रुद्राक्षी माला,",
  "हाथ में झोली चिमटा, आसन मृगशाला॥",
  "ॐ जय कलाधारी हरे॥",
  "",
  "सुंदर सेली सिंगी, वैरागन सोहे,",
  "गऊ पालक रखवालक, भगतन मन मोहे॥",
  "ॐ जय कलाधारी हरे॥",
  "",
  "अंग भभूत रमाई, मूर्ति प्रभु रंगी,",
  "रोट चढ़त रविवार को, फल फूल मिश्री मेवा॥",
  "ॐ जय कलाधारी हरे॥",
  "",
  "श्री बालक नाथ जी की आरती, जो कोई नित गावे,",
  "कहते हैं सेवक तेरे, मन वांछित फल पावे॥",
  "ॐ जय कलाधारी हरे॥",
];

const mataAarti = [
  "जय अम्बे गौरी, मैया जय श्यामा गौरी।",
  "तुमको निशदिन ध्यावत, हरि ब्रह्मा शिवरी॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "मांग सिंदूर विराजत, टीको मृगमद को।",
  "उज्जवल से दोऊ नैना, चंद्रबदन नीको॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "कनक समान कलेवर, रक्ताम्बर राजै।",
  "रक्तपुष्प गलमाला, कंठन पर साजै॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "केहरि वाहन राजत, खड्ग खप्परधारी।",
  "सुर-नर मुनिजन सेवत, तिनके दुःखहारी॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "कानन कुंडल शोभित, नासाग्रे मोती।",
  "कोटिक चंद्र दिवाकर, राजत सम ज्योति॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "चंड-मुंड संहारे, महिषासुर घाती।",
  "धूम्र विलोचन नैना, निशदिन मदमाती॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "ब्रह्माणी, रुद्राणी, तुम कमला रानी।",
  "आगम निगम बखानी, तुम शिव पटरानी॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "चौसठ योगिनी गावत, नृत्य करै भैरू।",
  "बाजत ताल मृदंगा, अरु बाजै डमरू॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "तुम ही जग की माता, तुम ही हो भवानी।",
  "भक्तन की दुःख हरता, सुख संपत्ति कानी॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "भुजा चार अति शोभित, खड्ग खप्परधारी।",
  "मनवांछित फल पावत, सेवत नर-नारी॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "कंचन थाल विराजत, अगर कपूर बाती।",
  "श्री मालकेतु में राजत, कोटि रतन ज्योति॥",
  "ॐ जय अम्बे गौरी॥",
  "",
  "श्री अम्बे जी की आरती, जो कोई नर गावे।",
  "कहत शिवानंद स्वामी, सुख संपत्ति पावे॥",
  "ॐ जय अम्बे गौरी॥",
];


const krishnaAarti = [
  "आरती कुंजबिहारी की,",
  "श्री गिरिधर कृष्ण मुरारी की॥",
  "",
  "गले में बैजंती माला, बजावै मुरली मधुर बाला।",
  "श्रवण में कुण्डल झलकाला, नंद के आनंद नंदलाला।",
  "गगन सम अंग कांति काली, राधिका चमक रही आली।",
  "लतन में ठाढ़े बनमाली, भ्रमर सी अलक, कस्तूरी तिलक, चंद्र सी झलक,",
  "ललित छवि श्यामा प्यारी की, श्री गिरिधर कृष्ण मुरारी की॥",
  "",
  "कनकमय मोर मुकुट बिलसै, देवता दरसन को तरसैं।",
  "गगन सों सुमन रासि बरसै, बजे मुरचंग, मधुर मिरदंग, ग्वालिन संग,",
  "अतुल रति गोप कुमारी की, श्री गिरिधर कृष्ण मुरारी की॥",
  "",
  "जहां ते प्रकट भई गंगा, कलुष कलि हारिणि श्री गंगा।",
  "स्मरन ते होत मोह भंगा, बसी शिव सीस, जटा के बीच, हरै अघ कीच,",
  "चरन छवि श्रीबनवारी की, श्री गिरिधर कृष्ण मुरारी की॥",
  "",
  "चमकती उज्ज्वल तट रेनू, बज रही वृंदावन बेनू।",
  "चहुं दिसि गोपि ग्वाल धेनू, हंसत मृदु मंद, चांदनी चंद, कटत भव फंद,",
  "टेर सुन दीन भिखारी की, श्री गिरिधर कृष्ण मुरारी की॥",
];

const ganeshAarti = [
  "जय गणेश जय गणेश, जय गणेश देवा।",
  "माता जाकी पार्वती, पिता महादेवा॥",
  "",
  "एक दन्त दयावन्त, चार भुजा धारी।",
  "माथे सिंदूर सोहे, मूसे की सवारी॥",
  "जय गणेश जय गणेश, जय गणेश देवा॥",
  "",
  "पान चढ़े फूल चढ़े, और चढ़े मेवा।",
  "लड्डुअन का भोग लगे, सन्त करें सेवा॥",
  "जय गणेश जय गणेश, जय गणेश देवा॥",
  "",
  "अंधन को आँख देत, कोढ़िन को काया।",
  "बाँझन को पुत्र देत, निर्धन को माया॥",
  "जय गणेश जय गणेश, जय गणेश देवा॥",
  "",
  "दीनन की लाज रखो, शम्भु सुतकारी।",
  "कामना को पूर्ण करो, जाऊँ बलिहारी॥",
  "जय गणेश जय गणेश, जय गणेश देवा॥",
  "",
  "सूर श्याम शरण आए, सफल कीजे सेवा।",
  "माता जाकी पार्वती, पिता महादेवा॥",
  "जय गणेश जय गणेश, जय गणेश देवा॥",
];

const lakshmiAarti = [
  "ॐ जय लक्ष्मी माता, मैया जय लक्ष्मी माता।",
  "तुमको निशिदिन सेवत, हरि विष्णु विधाता॥",
  "ॐ जय लक्ष्मी माता॥",
  "",
  "उमा, रमा, ब्रह्माणी, तुम ही जग-माता।",
  "सूर्य-चन्द्रमा ध्यावत, नारद ऋषि गाता॥",
  "ॐ जय लक्ष्मी माता॥",
  "",
  "दुर्गा रूप निरंजनी, सुख सम्पत्ति दाता।",
  "जो कोई तुमको ध्यावत, ऋद्धि-सिद्धि धन पाता॥",
  "ॐ जय लक्ष्मी माता॥",
  "",
  "तुम पाताल-निवासिनि, तुम ही शुभदाता।",
  "कर्म-प्रभाव-प्रकाशिनी, भवनिधि की त्राता॥",
  "ॐ जय लक्ष्मी माता॥",
  "",
  "जिस घर में तुम रहतीं, सब सद्गुण आता।",
  "सब सम्भव हो जाता, मन नहीं घबराता॥",
  "ॐ जय लक्ष्मी माता॥",
  "",
  "तुम बिन यज्ञ न होते, वस्त्र न कोई पाता।",
  "खान-पान का वैभव, सब तुमसे आता॥",
  "ॐ जय लक्ष्मी माता॥",
  "",
  "शुभ-गुण मन्दिर सुन्दर, क्षीरोदधि-जाता।",
  "रत्न चतुर्दश तुम बिन, कोई नहीं पाता॥",
  "ॐ जय लक्ष्मी माता॥",
  "",
  "महालक्ष्मीजी की आरती, जो कोई जन गाता।",
  "उर आनन्द समाता, पाप उतर जाता॥",
  "ॐ जय लक्ष्मी माता॥",
];

const vaishnoKatha = [
  "माता वैष्णो देवी त्रिकूट पर्वत की पवित्र गुफा में तीन पिंडियों के रूप में विराजती हैं — महासरस्वती, महालक्ष्मी और महाकाली। मान्यता है कि तीनों देवियों की शक्ति मिलकर वैष्णवी कन्या के रूप में प्रकट हुई, जिन्होंने केवल भगवान विष्णु से विवाह का संकल्प लिया था।",
  "कटरा के पास हंसाली गाँव में पंडित श्रीधर माता के परम भक्त थे, पर बहुत निर्धन थे। एक दिव्य कन्या ने उनसे पूरे गाँव के लिए भंडारा करने को कहा। श्रीधर चिंतित हुए कि इतने लोगों को कैसे खिलाएँगे, पर कन्या ने अपने छोटे से पात्र से सबको भरपेट भोजन कराया और भोजन फिर भी बच रहा।",
  "भंडारे में गुरु गोरखनाथ के शिष्य भैरों नाथ भी आए। उन्होंने मांस और मदिरा की माँग की, पर कन्या ने कहा कि यह सात्विक भंडारा है। भैरों ने अहंकार में कन्या को पकड़ना चाहा, तो माता त्रिकूट पर्वत की ओर चल पड़ीं। रास्ते में उन्होंने बाण चलाकर धरती से जल निकाला, जिसे आज बाणगंगा कहते हैं, और एक गुफा में नौ महीने तप किया, जिसे अर्धकुमारी कहते हैं।",
  "भैरों गुफा तक पहुँच गया, तब माता गुफा के दूसरे सिरे से निकलकर पवित्र गुफा में महाकाली का रूप धारण कर भैरों का सिर धड़ से अलग कर दिया। सिर दूर पहाड़ पर जा गिरा, जिसे भैरव घाटी कहते हैं। मरते समय भैरों ने क्षमा माँगी, और दयालु माता ने वरदान दिया कि उनके दर्शन के बाद भैरों के दर्शन किए बिना यात्रा पूरी नहीं होगी।",
  "इसीलिए आज भी जो भक्त माता वैष्णो देवी के दर्शन करते हैं, वे भैरव बाबा के दर्शन भी करते हैं। बोलो — जय माता दी!",
];

const BUILTIN = [
  { title: "🙏 ਬਾਬਾ ਬਾਲਕ ਨਾਥ ਜੀ ਦੀ ਆਰਤੀ", subtitle: "ॐ जय कलाधारी हरे", lines: babaAarti },
  { title: "🙏 ਮਾਤਾ ਰਾਣੀ ਦੀ ਆਰਤੀ", subtitle: "जय अम्बे गौरी", lines: mataAarti },
  { title: "🙏 ਸ੍ਰੀ ਕ੍ਰਿਸ਼ਨ ਜੀ ਦੀ ਆਰਤੀ", subtitle: "आरती कुंजबिहारी की", lines: krishnaAarti },
  { title: "🙏 ਸ੍ਰੀ ਗਣੇਸ਼ ਜੀ ਦੀ ਆਰਤੀ", subtitle: "जय गणेश देवा", lines: ganeshAarti },
  { title: "🙏 ਲਕਸ਼ਮੀ ਮਾਤਾ ਜੀ ਦੀ ਆਰਤੀ", subtitle: "ॐ जय लक्ष्मी माता", lines: lakshmiAarti },
];

const card = { background:"#fff8ec", border:"2px solid #f2b705", borderRadius:20, padding:"24px 20px", margin:"20px auto", maxWidth:760, boxShadow:"0 8px 24px rgba(0,0,0,.18)" };
const input = { width:"100%", padding:"12px 14px", borderRadius:12, border:"2px solid #e0b25a", fontSize:"1rem", margin:"6px 0 14px", boxSizing:"border-box", background:"#fff" };
const btn = { background:"#c62828", color:"#fff", fontWeight:900, border:"none", padding:"13px 28px", borderRadius:999, fontSize:"1rem", cursor:"pointer" };

function ShareCopy({ title, text }) {
  const [copied, setCopied] = useState(false);
  const full = title + "\n\n" + text + "\n\n— SDS LIVE, Sidhnath De Sewadar\nhttps://www.sidhnathdesewadar.com/aarti";
  return (
    <div style={{ textAlign:"center", marginTop:16 }}>
      <a href={"https://wa.me/?text=" + encodeURIComponent(full)} target="_blank" rel="noreferrer"
        style={{ display:"inline-block", background:"#25d366", color:"#fff", fontWeight:900, textDecoration:"none", padding:"10px 22px", borderRadius:999, margin:"0 6px 8px" }}>
        WhatsApp Share
      </a>
      <button onClick={async () => { try { await navigator.clipboard.writeText(full); setCopied(true); } catch {} }}
        style={{ background:"#ffb300", color:"#3a1500", fontWeight:900, border:"none", padding:"10px 22px", borderRadius:999, margin:"0 6px 8px", cursor:"pointer" }}>
        {copied ? "Copy Ho Gaya ✓" : "Bol Copy Karo"}
      </button>
    </div>
  );
}

function AartiCard({ title, subtitle, lines }) {
  return (
    <section style={card}>
      <h2 style={{ color:"#8d1400", textAlign:"center", margin:"0 0 4px", fontSize:"1.7rem" }}>{title}</h2>
      <p style={{ textAlign:"center", color:"#8a5a00", margin:"0 0 18px", fontWeight:700 }}>{subtitle}</p>
      <div style={{ textAlign:"center", fontSize:"1.13rem", lineHeight:1.9, color:"#3a1500", whiteSpace:"pre-wrap" }}>
        {lines.map((line,i)=> line==="" ? <div key={i} style={{height:14}}/> : <div key={i}>{line}</div>)}
      </div>
      <ShareCopy title={title} text={lines.join("\n")} />
    </section>
  );
}

export default function AartiPage() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name:"", mobile:"", title:"", category:"Aarti", lyrics:"" });
  const [msg, setMsg] = useState("");
  const [adminPw, setAdminPw] = useState("");
  const [token, setToken] = useState("");
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [adminMsg, setAdminMsg] = useState("");

  async function loadPosts() {
    try {
      const r = await fetch("/api/aarti", { cache:"no-store" });
      const d = await r.json();
      if (d.posts) setPosts(d.posts);
    } catch {}
  }
  useEffect(() => { loadPosts(); }, []);

  async function submit(e) {
    e.preventDefault();
    setMsg("Bhej rahe haan...");
    try {
      const r = await fetch("/api/aarti", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(form) });
      const d = await r.json();
      if (!r.ok) { setMsg(d.error || "Galti ho gayi, dobara try karo."); return; }
      setMsg("Dhannvaad! Tuhadi aarti/lyrics mil gaye ne. Admin approve karan ton baad eh is page te dikhnege. 🙏");
      setForm({ name:"", mobile:"", title:"", category:"Aarti", lyrics:"" });
    } catch { setMsg("Galti ho gayi, dobara try karo."); }
  }

  async function adminCall(body) {
    const r = await fetch("/api/aarti/admin", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(body) });
    return { ok:r.ok, data: await r.json() };
  }
  async function adminLogin(e) {
    e.preventDefault();
    const { ok, data } = await adminCall({ action:"login", password:adminPw });
    if (!ok) { setAdminMsg(data.error || "Login nahi hoya."); return; }
    setToken(data.token);
    refreshAdmin(data.token);
  }
  async function refreshAdmin(tk) {
    const { ok, data } = await adminCall({ action:"list", token: tk || token });
    if (ok) { setPending(data.pending || []); setApproved(data.approved || []); setAdminMsg(""); }
  }
  async function adminAction(action, id) {
    const { ok, data } = await adminCall({ action, id, token });
    if (!ok) { setAdminMsg(data.error || "Galti ho gayi."); return; }
    refreshAdmin();
    loadPosts();
  }

  const q = search.trim().toLowerCase();
  const shown = posts.filter(p => !q || (p.title+" "+p.category+" "+p.lyrics).toLowerCase().includes(q));

  return (
    <main style={{ minHeight:"100vh", background:"linear-gradient(180deg,#4a0a0a 0%,#7a1400 45%,#3a0808 100%)", fontFamily:"system-ui, sans-serif", padding:"0 14px 44px" }}>
      <header style={{ textAlign:"center", padding:"34px 0 6px", color:"#fff" }}>
        <div style={{ fontSize:"2rem" }}>🪔</div>
        <h1 style={{ margin:"6px 0 4px", fontSize:"2.1rem", color:"#ffb300" }}>ਆਰਤੀ ਸੰਗ੍ਰਹਿ</h1>
        <p style={{ margin:0, fontSize:"1.05rem" }}>Aarti, Bhajan, Katha, Chalisa — poore bol. Tusi vi apni aarti/lyrics bhej sakde ho!</p>
        <p style={{ margin:"10px 0 0", fontWeight:800 }}>SDS LIVE — Sidhnath De Sewadar</p>
        <p style={{ marginTop:14 }}>
          <a href="/" style={{ color:"#ffb300", fontWeight:800, margin:"0 10px" }}>🏠 Home</a>
          <a href="/news" style={{ color:"#ffb300", fontWeight:800, margin:"0 10px" }}>📰 Dharmik Khabran</a>
        </p>
      </header>

      {BUILTIN.map((a,i)=>(<AartiCard key={i} {...a} />))}

      <section style={card}>
        <h2 style={{ color:"#8d1400", textAlign:"center", margin:"0 0 4px", fontSize:"1.7rem" }}>🙏 ਵੈਸ਼ਨੋ ਮਾਤਾ ਜੀ ਦੀ ਕਥਾ</h2>
        <p style={{ textAlign:"center", color:"#8a5a00", margin:"0 0 18px", fontWeight:700 }}>जय माता दी</p>
        {vaishnoKatha.map((para,i)=>(<p key={i} style={{ fontSize:"1.08rem", lineHeight:1.85, color:"#3a1500" }}>{para}</p>))}
        <ShareCopy title="ਵੈਸ਼ਨੋ ਮਾਤਾ ਜੀ ਦੀ ਕਥਾ" text={vaishnoKatha.join("\n\n")} />
      </section>

      <section style={{ ...card, background:"#fff3d6" }}>
        <h2 style={{ color:"#8d1400", textAlign:"center", marginTop:0 }}>📿 Sangat Diyan Bhejiyan Aartiyan / Lyrics</h2>
        <input style={input} placeholder="🔍 Labho — aarti da naam likho..." value={search} onChange={e=>setSearch(e.target.value)} />
        {shown.length===0 && <p style={{ textAlign:"center", color:"#8a5a00" }}>Haje koi aarti nahi mili. Thalle form bhar ke pehli aarti tusi bhej sakde ho! 🙏</p>}
        {shown.map(p=>(
          <div key={p.id} style={{ background:"#fff8ec", border:"1px solid #f2b705", borderRadius:16, padding:"18px 16px", margin:"14px 0" }}>
            <h3 style={{ color:"#8d1400", textAlign:"center", margin:"0 0 2px" }}>{p.title}</h3>
            <p style={{ textAlign:"center", color:"#8a5a00", margin:"0 0 12px", fontWeight:700 }}>{p.category}{p.name ? " • Bhejya: "+p.name : ""}</p>
            <div style={{ textAlign:"center", fontSize:"1.1rem", lineHeight:1.9, color:"#3a1500", whiteSpace:"pre-wrap" }}>{p.lyrics}</div>
            <ShareCopy title={p.title} text={p.lyrics} />
          </div>
        ))}
      </section>

      <section style={card}>
        <h2 style={{ color:"#8d1400", textAlign:"center", marginTop:0 }}>✍️ Apni Aarti / Lyrics Bhejo</h2>
        <p style={{ textAlign:"center", color:"#8a5a00" }}>Koi vi aarti, bhajan, katha ya chalisa de bol bhej sakde ho. Admin approve karan ton baad publish ho javegi.</p>
        <form onSubmit={submit}>
          <label>Tuhada Naam</label>
          <input style={input} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Naam likho" />
          <label>Mobile Number *</label>
          <input style={input} value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})} placeholder="10 ank da mobile number" inputMode="numeric" required />
          <label>Aarti / Bhajan Da Naam *</label>
          <input style={input} value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Jiven: Baba Balak Nath Ji Di Aarti" required />
          <label>Category</label>
          <select style={input} value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
            <option>Aarti</option><option>Bhajan</option><option>Katha</option><option>Chalisa</option>
          </select>
          <label>Poore Bol (Lyrics) *</label>
          <textarea style={{...input, minHeight:200}} value={form.lyrics} onChange={e=>setForm({...form,lyrics:e.target.value})} placeholder="Poore bol ithe likho / paste karo..." required />
          <div style={{ textAlign:"center" }}><button style={btn} type="submit">Bhejo 🙏</button></div>
          {msg && <p style={{ textAlign:"center", fontWeight:800, color:"#8d1400" }}>{msg}</p>}
        </form>
      </section>

      <section style={{ ...card, background:"#f3e2c7" }}>
        <h2 style={{ color:"#8d1400", textAlign:"center", marginTop:0 }}>🔐 Admin</h2>
        {!token ? (
          <form onSubmit={adminLogin} style={{ textAlign:"center" }}>
            <input style={{...input, maxWidth:340}} type="password" value={adminPw} onChange={e=>setAdminPw(e.target.value)} placeholder="Admin password" />
            <br/><button style={btn} type="submit">Login</button>
          </form>
        ) : (
          <div>
            <h3 style={{ color:"#8d1400" }}>⏳ Approve Karan Waliyan ({pending.length})</h3>
            {pending.length===0 && <p>Koi pending nahi hai.</p>}
            {pending.map(p=>(
              <div key={p.id} style={{ background:"#fff8ec", borderRadius:14, padding:"14px", margin:"12px 0", border:"1px solid #e0b25a" }}>
                <b>{p.title}</b> — {p.category}<br/>
                <small>Bhejya: {p.name || "-"} • {p.mobile}</small>
                <div style={{ whiteSpace:"pre-wrap", margin:"10px 0", maxHeight:220, overflowY:"auto", color:"#3a1500" }}>{p.lyrics}</div>
                <button style={{...btn, background:"#2e7d32", padding:"9px 20px", marginRight:8}} onClick={()=>adminAction("approve",p.id)}>✅ Approve</button>
                <button style={{...btn, background:"#ef6c00", padding:"9px 20px", marginRight:8}} onClick={()=>adminAction("reject",p.id)}>❌ Reject</button>
                <button style={{...btn, background:"#616161", padding:"9px 20px"}} onClick={()=>adminAction("delete",p.id)}>🗑 Delete</button>
              </div>
            ))}
            <h3 style={{ color:"#8d1400" }}>✅ Publish Hoyian ({approved.length})</h3>
            {approved.map(p=>(
              <div key={p.id} style={{ background:"#fff8ec", borderRadius:14, padding:"12px 14px", margin:"10px 0", border:"1px solid #e0b25a" }}>
                <b>{p.title}</b> — {p.category} <small>({p.name || "-"} • {p.mobile})</small>
                <button style={{...btn, background:"#616161", padding:"7px 16px", marginLeft:10}} onClick={()=>adminAction("delete",p.id)}>🗑 Delete</button>
              </div>
            ))}
          </div>
        )}
        {adminMsg && <p style={{ textAlign:"center", fontWeight:800, color:"#c62828" }}>{adminMsg}</p>}
      </section>

      <div style={{ textAlign:"center", marginTop:26 }}>
        <p style={{ color:"#ffd9a0" }}>Live Telecast layi sampark: <a href="tel:+919878712618" style={{ color:"#fff", fontWeight:900 }}>9878712618</a></p>
        <p style={{ color:"#ffb300", fontWeight:800 }}>SDS LIVE — Sidhnath De Sewadar • 9878712618</p>
        <p style={{ color:"#ffb300", fontWeight:800 }}>ਜੈ ਬਾਬਾ ਬਾਲਕ ਨਾਥ ਜੀ • ਜੈ ਮਾਤਾ ਦੀ</p>
      </div>
    </main>
  );
}
