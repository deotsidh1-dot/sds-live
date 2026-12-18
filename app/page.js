
export default function Home() {
  return (
    <main style={{
      fontFamily: "Arial",
      background: "#fff",
      color: "#222",
      textAlign: "center"
    }}>

      <header style={{
        background: "#b5121b",
        color: "white",
        padding: "18px"
      }}>
        <h1>SDS LIVE</h1>
        <p>ਸਿੱਧਨਾਥ ਦੇ ਸੇਵਾਦਾਰ</p>
        <p>🙏 ਜੈ ਬਾਬਾ ਬਾਲਕ ਨਾਥ ਜੀ 🙏</p>
      </header>

      <section>
        <img
          src="/baba-ji.webp"
          alt="Baba Balak Nath Ji"
          style={{
            width: "100%",
            maxHeight: "650px",
            objectFit: "contain",
            display: "block",
            background: "#fff"
          }}
        />
      </section>

      <section style={{
        padding: "20px",
        background: "#fff5e9"
      }}>
        <h2>🙏 ਜੈ ਬਾਬਾ ਬਾਲਕ ਨਾਥ ਜੀ 🙏</h2>
        <p>ਬਾਬਾ ਜੀ ਦੀ ਕਿਰਪਾ ਸਭ ਉੱਤੇ ਬਣੀ ਰਹੇ।</p>
      </section>

      <section style={{padding: "20px"}}>
        <h2>Advertisement</h2>
        <p>ਇੱਥੇ SDS LIVE ਵੱਲੋਂ ਇਸ਼ਤਿਹਾਰ ਦਿਖਾਏ ਜਾਣਗੇ।</p>
      </section>

      <section style={{
        background: "#222",
        color: "white",
        padding: "20px"
      }}>
        <h2>🔴 SDS LIVE TV</h2>

        <div style={{
          background: "#444",
          aspectRatio: "16/9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          YouTube Live Video ਇੱਥੇ ਚੱਲੇਗੀ
        </div>

        <a
          href="https://www.youtube.com/@SDSLIVE"
          target="_blank"
          style={{
            display: "inline-block",
            background: "red",
            color: "white",
            padding: "14px 25px",
            margin: "20px",
            textDecoration: "none",
            borderRadius: "5px"
          }}
        >
          ▶ SUBSCRIBE SDS LIVE
        </a>
      </section>

      <footer style={{
        background: "#111",
        color: "white",
        padding: "20px"
      }}>
        <h3>SDS LIVE</h3>
        <p>Contact: 9878712618</p>
        <p>© 2026 SDS LIVE</p>
      </footer>

    </main>
  );
}
