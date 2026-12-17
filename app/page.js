
export default function Home() {
  return (
    <main style={{fontFamily:"Arial", color:"#222"}}>
      <header style={{
        background:"#d71920",
        color:"white",
        padding:"20px",
        textAlign:"center"
      }}>
        <h1>SDS LIVE</h1>
        <p>ਤੁਹਾਡੀ ਆਪਣੀ ਪੰਜਾਬੀ ਨਿਊਜ਼ ਵੈੱਬਸਾਈਟ</p>
        <p>Punjab | Hindi | Breaking News</p>
      </header>

      <nav style={{
        background:"#222",
        color:"white",
        padding:"14px",
        textAlign:"center"
      }}>
        Home　 Punjab News　 City News　 Live TV　 Contact
      </nav>

      <section style={{
        padding:"35px 15px",
        textAlign:"center",
        background:"#fff3f3"
      }}>
        <h2>Welcome to SDS LIVE</h2>
        <h3>ਪੰਜਾਬ ਦੀ ਹਰ ਖ਼ਬਰ, ਸਭ ਤੋਂ ਪਹਿਲਾਂ</h3>
        <p>Punjab News | City News | Live Events</p>
        <button style={{
          background:"#d71920",
          color:"white",
          padding:"13px 25px",
          border:0,
          borderRadius:"5px"
        }}>
          Watch Live TV
        </button>
      </section>

      <section style={{padding:"25px"}}>
        <h2 style={{color:"#d71920"}}>Latest News</h2>
        <p>ਤਾਜ਼ਾ ਖ਼ਬਰਾਂ ਜਲਦੀ ਹੀ ਇੱਥੇ ਦਿਖਾਈਆਂ ਜਾਣਗੀਆਂ।</p>
        <hr/>
        <h2 style={{color:"#d71920"}}>24×7 Live TV</h2>
        <p>Watch SDS LIVE News and Events.</p>
        <h2 style={{color:"#d71920"}}>City News</h2>
        <p>ਲੁਧਿਆਣਾ | ਜਲੰਧਰ | ਅੰਮ੍ਰਿਤਸਰ | ਪਟਿਆਲਾ</p>
        <h2 style={{color:"#d71920"}}>Reporter Login</h2>
        <p>City reporters can upload local news.</p>
      </section>

      <footer style={{
        background:"#222",
        color:"white",
        padding:"25px",
        textAlign:"center"
      }}>
        <h3>SDS LIVE</h3>
        <p>sidhnathdesewadar.com</p>
        <p>© 2026 SDS LIVE. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
