
"use client";

import { useEffect, useState } from "react";

export default function NewsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/news", { cache: "no-store" })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Khabran load nahi hoyian.");
        }

        setPosts(data.posts || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const siteUrl = "https://www.sidhnathdesewadar.com";

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>🙏 SDS LIVE - Latest News</h1>
      <p style={styles.subtitle}>
        Baba Balak Nath Ji, Mata Rani Jagran ਅਤੇ ਧਾਰਮਿਕ ਸਮਾਗਮਾਂ ਦੀਆਂ ਤਾਜ਼ਾ ਖ਼ਬਰਾਂ
      </p>

      {loading && <p style={styles.message}>ਖ਼ਬਰਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ...</p>}

      {error && <p style={styles.error}>{error}</p>}

      {!loading && !error && posts.length === 0 && (
        <p style={styles.message}>ਹਾਲੇ ਕੋਈ ਖ਼ਬਰ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।</p>
      )}

      <div style={styles.grid}>
        {posts.map((post) => {
          const newsUrl = `${siteUrl}/news/${encodeURIComponent(post.id)}`;

          const shareText = `${post.headline}\n${newsUrl}`;

          return (
            <article key={post.id} style={styles.card}>
              <a href={`/news/${encodeURIComponent(post.id)}`}>
                {post.photo && (
                  <img
                    src={post.photo}
                    alt={post.headline}
                    style={styles.photo}
                  />
                )}
              </a>

              <div style={styles.content}>
                <span style={styles.badge}>
                  {post.programme_type}
                </span>

                <h2 style={styles.heading}>
                  <a
                    href={`/news/${encodeURIComponent(post.id)}`}
                    style={styles.headingLink}
                  >
                    {post.headline}
                  </a>
                </h2>

                <p style={styles.meta}>
                  📅 {post.programme_date || ""}
                  <br />
                  📍 {post.place || ""}
                  <br />
                  🙏 {post.organiser || ""}
                </p>

                <p style={styles.details}>
                  {post.details
                    ? post.details.slice(0, 180) +
                      (post.details.length > 180 ? "..." : "")
                    : ""}
                </p>

                <a
                  href={`/news/${encodeURIComponent(post.id)}`}
                  style={styles.readMore}
                >
                  ਪੂਰੀ ਖ਼ਬਰ ਪੜ੍ਹੋ →
                </a>

                <div style={styles.buttons}>
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...styles.button, background: "#25D366" }}
                  >
                    WhatsApp Share
                  </a>

                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(newsUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...styles.button, background: "#1877F2" }}
                  >
                    Facebook Share
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

const styles = {
  main: {
    background: "#fff8ec",
    minHeight: "100vh",
    padding: "25px 12px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    color: "#7b3510",
    fontSize: "28px",
    marginBottom: "8px",
  },
  subtitle: {
    textAlign: "center",
    color: "#805000",
    marginBottom: "25px",
    lineHeight: 1.7,
  },
  message: {
    textAlign: "center",
    padding: "25px",
    color: "#555",
  },
  error: {
    textAlign: "center",
    color: "red",
    padding: "20px",
  },
  grid: {
    maxWidth: "1100px",
    margin: "auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "white",
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 2px 12px #ddd",
  },
  photo: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    display: "block",
  },
  content: {
    padding: "16px",
  },
  badge: {
    display: "inline-block",
    background: "#a56a16",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
  },
  heading: {
    color: "#4a0d0d",
    fontSize: "21px",
    lineHeight: 1.4,
  },
  headingLink: {
    color: "inherit",
    textDecoration: "none",
  },
  meta: {
    color: "#805000",
    lineHeight: 1.8,
    fontWeight: "bold",
    fontSize: "14px",
  },
  details: {
    color: "#444",
    lineHeight: 1.7,
    whiteSpace: "pre-wrap",
  },
  readMore: {
    display: "inline-block",
    color: "#9a4d00",
    fontWeight: "bold",
    marginTop: "8px",
    textDecoration: "none",
  },
  buttons: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "15px",
  },
  button: {
    color: "white",
    padding: "10px 12px",
    borderRadius: "7px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "13px",
  },
};
