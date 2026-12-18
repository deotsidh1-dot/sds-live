
export default function Home() {
  const videos = [
    { title: "Baba Balak Nath Ji Live", category: "LIVE DARSHAN" },
    { title: "Jai Baba Balak Nath Ji", category: "BHAJAN" },
    { title: "Mata Rani Jagran", category: "JAGRAN" },
  ];

  return (
    <main>
      <style jsx global>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; color: #222; }
        a { text-decoration: none; }
        .top { background: #990d17; color: white; padding: 9px 5%; text-align: center; }
        header { background: white; padding: 15px 5%; display: flex;
          align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 15px; }
        .logo { color: #b5121b; font-size: 30px; font-weight: 900; }
        nav { display: flex; gap: 18px; flex-wrap: wrap; }
        nav a { color: #333; font-weight: bold; font-size: 14px; }
        .hero { background: #fff5ed; padding: 25px 5%; text-align: center; }
        .hero img { width: 100%; max-height: 620px; object-fit: contain; }
        .hero h1 { color: #a10e18; }
        .section { padding: 35px 5%; }
        .heading { text-align: center; color: #a10e18; margin-bottom: 25px; }
        .ad { background: #fff1d9; border: 2px dashed #d7a34b;
          padding: 35px 15px; text-align: center; border-radius: 10px; }
        .live { background: #181818; color: white; text-align: center; }
        .video { width: 100%; aspect-ratio: 16/9; border: 0; }
        .btn { display: inline-block; background: #d71920; color: white;
          padding: 13px 24px; border-radius: 5px; margin: 12px 5px; font-weight: bold; }
        .cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap: 18px; }
        .card { background: white; border: 1px solid #eee; padding: 22px;
          border-radius: 10px; box-shadow: 0 2px 10px #0000000c; text-align: center; }
        .card h3 { color: #a10e18; }
        footer { background: #171717; color: white; text-align: center; padding: 30px 15px; }
        footer a { color: white; margin: 8px; }
        @media(max-width:600px) {
          header { justify-content: center; text-align: center; }
          nav { justify-content: center; }
          .logo { font-size: 25px; }
          .section { padding: 25px 4%; }
        }
      `}</style>

      <div className="top">
        🙏 ਜੈ ਬਾਬਾ ਬਾਲਕ ਨਾਥ ਜੀ 🙏 | Welcome to SDS LIVE
      </div>

      <header>
        <div className="logo">SDS LIVE</div>
        <nav>
          <a href="#home">HOME</a>
          <a href="#live">LIVE</a>
          <a href="#news">DHARMIK NEWS</a>
          <a href="#videos">VIDEOS</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <img src="/baba-ji.jpg" alt="Baba Balak Nath Ji" />
        <h1>🙏 ਜੈ ਬਾਬਾ ਬਾਲਕ ਨਾਥ ਜੀ 🙏</h1>
        <h2>ਸਿੱਧਨਾਥ ਦੇ ਸੇਵਾਦਾਰ | SIDHNATH DE SEWADAR</h2>
        <p>ਧਾਰਮਿਕ ਸਮਾਗਮਾਂ, ਜਗਰਾਤਿਆਂ ਅਤੇ ਚੌਂਕੀਆਂ ਦਾ ਸਿੱਧਾ ਪ੍ਰਸਾਰਣ।</p>
      </section>

      <section className="section">
        <h2 className="heading">OUR ADVERTISEMENT PARTNERS</h2>
        <div className="ad">
          <h3>📢 Advertisement</h3>
          <p>ਇੱਥੇ SDS LIVE ਵੱਲੋਂ ਇਸ਼ਤਿਹਾਰ ਦਿਖਾਏ ਜਾਣਗੇ।</p>
          <p>Contact: 9878712618</p>
        </div>
      </section>

      <section className="section live" id="live">
        <h2>🔴 SDS LIVE TV</h2>
        <p>Watch Our Live Religious Programs</p>
        <iframe
          className="video"
          src="https://www.youtube.com/embed/live_stream?channel=UC0HRiH4OijxaVbtsGQ64hsQ"
          title="SDS LIVE YouTube"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <a className="btn"
          href="https://www.youtube.com/channel/UC0HRiH4OijxaVbtsGQ64hsQ?sub_confirmation=1"
          target="_blank" rel="noreferrer">
          ▶ SUBSCRIBE SDS LIVE
        </a>
      </section>

      <section className="section" id="news">
        <h2 className="heading">ਧਾਰਮਿਕ ਖ਼ਬਰਾਂ | DHARMIK NEWS</h2>
        <div className="cards">
          <div className="card">
            <h3>🙏 ਮੰਦਰ ਸਮਾਚਾਰ</h3>
            <p>ਮੰਦਰਾਂ ਅਤੇ ਧਾਰਮਿਕ ਸਥਾਨਾਂ ਦੀਆਂ ਖ਼ਬਰਾਂ।</p>
          </div>
          <div className="card">
            <h3>🪔 ਜਗਰਾਤੇ</h3>
            <p>ਜਗਰਾਤਿਆਂ ਅਤੇ ਚੌਂਕੀਆਂ ਦੀ ਜਾਣਕਾਰੀ।</p>
          </div>
          <div className="card">
            <h3>🚩 ਧਾਰਮਿਕ ਯਾਤਰਾਵਾਂ</h3>
            <p>ਧਾਰਮਿਕ ਯਾਤਰਾਵਾਂ ਅਤੇ ਸਮਾਗਮ।</p>
          </div>
        </div>
      </section>

      <section className="section" id="videos">
        <h2 className="heading">VIDEO GALLERY</h2>
        <div className="cards">
          {videos.map((video, index) => (
            <div className="card" key={index}>
              <h3>▶ {video.title}</h3>
              <p>{video.category}</p>
              <a className="btn"
                href="https://www.youtube.com/channel/UC0HRiH4OijxaVbtsGQ64hsQ"
                target="_blank" rel="noreferrer">
                WATCH VIDEO
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact">
        <h2>SDS LIVE</h2>
        <p>ਸਿੱਧਨਾਥ ਦੇ ਸੇਵਾਦਾਰ</p>
        <p>🙏 ਜੈ ਬਾਬਾ ਬਾਲਕ ਨਾਥ ਜੀ 🙏</p>
        <p>Contact: 9878712618</p>
        <p>
          <a href="https://www.youtube.com/channel/UC0HRiH4OijxaVbtsGQ64hsQ">
            YouTube
          </a>
        </p>
        <p>© 2026 SDS LIVE. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
