
export default function Home() {
  const channelId = "UCmWngvHpsQ1i04I6fDHXBgQ";
  const channelUrl = "https://www.youtube.com/@SidhNathdeSewadar";

      
  const videos = [
    { title: "Baba Balak Nath Ji Live", category: "LIVE DARSHAN" },
    { title: "Jai Baba Balak Nath Ji", category: "BHAJAN" },
    { title: "Mata Rani Jagran", category: "JAGRAN" },
  ];

  return (
    <main style={{
      fontFamily: "Arial, sans-serif",
      color: "#222",
      background: "#fff",
      minHeight: "100vh"
    }}>
      
      <header style={{
backgroundImage: "linear-gradient(rgba(40,20,0,0.35), rgba(40,20,0,0.35)), url('/sds-header-bg.webp')",
backgroundSize: "cover",
backgroundPosition: "center",
backgroundRepeat: "no-repeat",        
color: "white",
        padding: "12px 15px",
        textAlign: "center"
      }}>
        <img
          src="/sds-logo.png"
          alt="SDS LIVE Logo"
          style={{
            width: "90px",
            height: "90px",
            objectFit: "contain",
            display: "block",
            margin: "0 auto 8px",
            borderRadius: "50%"
          }}
        />
        <h1 style={{ margin: 0, fontSize: "32px" }}>SDS LIVE</h1>
        <p style={{ margin: "7px 0 0" }}>
          SIDHNATH DE SEWADAR
        </p>
      </header>

      <nav style={{
        background: "#222",
        padding: "13px",
        textAlign: "center"
      }}>
        {["HOME", "LIVE", "BHAJAN", "JAGRAN", "CONTACT"].map(item => (
          <a key={item} href={item === "CONTACT" ? "#contact" : "#home"}
            style={{
              color: "white",
              textDecoration: "none",
              margin: "0 10px",
              fontWeight: "bold",
              fontSize: "13px"
            }}>
            {item}
          </a>
        ))}
      </nav>

    
      <div style={{
        background: "#c90016",
        color: "white",
        padding: "12px 0",
        overflow: "hidden",
        whiteSpace: "nowrap"
      }}>
        <div style={{
          display: "inline-block",
          paddingLeft: "100%",
          animation: "sdsSlide 20s linear infinite",
          fontWeight: "bold",
          fontSize: "16px"
        }}>
          🔴 LATEST UPDATE: Baba Balak Nath Ji Live Darshan | Mata Rani Jagran | Upcoming Programs | New Bhajan | SDS LIVE
        </div>

        <style>{`
          @keyframes sdsSlide {
            from { transform: translateX(-100%); }
            to { transform: translateX(100vw); }
          }
        `}</style>
      </div>

                  <section id="gallery" style={{
        padding: "35px 15px",
        background: "#fff4f4",
        textAlign: "center"
      }}>
        <h2 style={{ color: "#c90016" }}>PHOTO GALLERY</h2>
        <p>SDS LIVE - Our Events & Memories</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
          maxWidth: "1000px",
          margin: "auto"
        }}>
          {[
            "_DSC5995.JPG",
            "_DSC5997.JPG",
            "_DSC6010.JPG",
            "_DSC6012.JPG"
          ].map((photo) => (
            <a
              key={photo}
              href={`/gallery/${photo}`}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={`/gallery/${photo}`}
                alt="SDS LIVE Event Photo"
                style={{
                  width: "100%",
                  height: "230px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  border: "2px solid #ddd"
                }}
              />
            </a>
          ))}
        </div>
      </section>
      <section id="home" style={{
        background: "#fff4f4",
        textAlign: "center",
        padding: "35px 15px"
      }}>
        <img
          src="/baba-ji.jpg"
          alt="Baba Balak Nath Ji"
          style={{
            width: "100%",
            maxWidth: "850px",
            maxHeight: "420px",
            objectFit: "contain",
            borderRadius: "12px"
          }}
        />
        <h2 style={{ color: "#c90016", fontSize: "28px" }}>
          जय बाबा बालक नाथ जी
        </h2>
        <p>आप सभी भक्तों का SDS LIVE में स्वागत है।</p>
        <a href={channelUrl + "?sub_confirmation=1"}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            background: "#c90016",
            color: "white",
            padding: "13px 25px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold"
          }}>
          SUBSCRIBE NOW
        </a>
      </section>

      <section id="live" style={{ padding: "30px 15px", textAlign: "center" }}>
        <h2 style={{ color: "#c90016" }}>🔴 LIVE NOW</h2>
        <p>Baba Balak Nath Ji Live Telecast</p>
        <div style={{
          width: "100%",
          maxWidth: "900px",
          margin: "auto",
          aspectRatio: "16 / 9"
        }}>
          <iframe
            src={`https://www.youtube.com/embed/live_stream?channel=${channelId}&autoplay=1&mute=1&playsinline=1`}
            title="SDS LIVE YouTube Live"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            style={{
              width: "100%",
              height: "100%",
              border: 0,
              borderRadius: "10px"
            }}
          />
        </div>
      </section>

      
<section style={{
  background: "#fff1f1",
  padding: "30px 15px",
  textAlign: "center"
}}>
  <h2 style={{ color: "#c90016" }}>ADVERTISEMENT</h2>

  <a
    href="https://www.instagram.com/gauravbhardwaajmusics/"
    target="_blank"
    rel="noreferrer"
    style={{ display: "inline-block" }}
  >
    <img
      src="/gaurav-bhardwaj.webp.jpg"
      alt="Gaurav Bhardwaj Music"
      style={{
        width: "100%",
        maxWidth: "850px",
        height: "auto",
        borderRadius: "12px",
        cursor: "pointer"
      }}
    />
  </a>

  <p><strong>Gaurav Bhardwaj Music</strong></p>
  <p>Instagram Profile Visit Karne Layee Photo Te Click Karo</p>

  <p>Apne Business di Advertisement layi Contact Karo</p>
  <a href="tel:9878712618"
    style={{ color: "#c90016", fontWeight: "bold" }}>
    9878712618
  </a>
</section>


      <section style={{ padding: "30px 15px", textAlign: "center" }}>
        <h2 style={{ color: "#c90016" }}>LATEST VIDEOS</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
          maxWidth: "950px",
          margin: "auto"
        }}>
          {videos.map((video, index) => (
            <a key={index}
              href={channelUrl + "/videos"}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#fff4f4",
                border: "1px solid #eee",
                borderRadius: "10px",
                padding: "25px 15px",
                textDecoration: "none",
                color: "#222"
              }}>
              <h3 style={{ color: "#c90016" }}>{video.category}</h3>
              <p>{video.title}</p>
              <strong>WATCH VIDEO ▶</strong>
            </a>
          ))}
        </div>
      </section>

      <section id="contact" style={{
        background: "#222",
        color: "white",
        padding: "30px 15px",
        textAlign: "center"
      }}>
        <h2>CONTACT SDS LIVE</h2>
        <p>SIDHNATH DE SEWADAR</p>
        <p>Marriage Live | Party Live | School Events | All Events Live</p>
        <p>Call: 9878712618</p>
        <a href={channelUrl}
          target="_blank"
          rel="noreferrer"
          style={{ color: "#ffcccc" }}>
          Visit Our YouTube Channel
        </a>
      </section>

      <footer style={{
        background: "#c90016",
        color: "white",
        padding: "14px",
        textAlign: "center"
      }}>
        © 2026 SDS LIVE | All Rights Reserved
      </footer>
    </main>
  );
}
