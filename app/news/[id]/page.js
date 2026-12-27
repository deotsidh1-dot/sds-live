
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function SingleNewsPage() {
  const params = useParams();
  const id = params.id;

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/news?id=${encodeURIComponent(id)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "News not found");
        setPost(data.post);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const shareUrl =
    `https://www.sidhnathdesewadar.com/news/${id}`;

  if (loading) {
    return <main style={styles.main}>News loading...</main>;
  }

  if (error || !post) {
    return <main style={styles.main}>News nahi mili.</main>;
  }

  const shareText = `${post.headline}\n${post.details}\n${shareUrl}`;

  return (
    <main style={styles.main}>
      <article style={styles.card}>
        <a href="/news" style={styles.back}>
          ← All News
        </a>

        {post.photo && (
          <img
            src={post.photo}
            alt={post.headline}
            style={styles.photo}
          />
        )}

        <div style={styles.badge}>
          {post.programme_type}
        </div>

        <h1 style={styles.heading}>{post.headline}</h1>

        <p style={styles.meta}>
          📅 {post.programme_date || ""}
          <br />
          📍 {post.place}
          <br />
          🙏 {post.organiser}
        </p>

        <p style={styles.details}>{post.details}</p>

        <hr />

        <h3>ਇਸ ਖ਼ਬਰ ਨੂੰ Share ਕਰੋ</h3>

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
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...styles.button, background: "#1877F2" }}
          >
            Facebook Share
          </a>

          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: post.headline,
                  text: shareText,
                  url: shareUrl,
                }).catch(() => {});
              } else {
                navigator.clipboard.writeText(shareUrl);
                alert("News link copied!");
              }
            }}
            style={{ ...styles.button, background: "#444" }}
          >
            Other Share
          </button>
        </div>
      </article>
    </main>
  );
}

const styles = {
  main: {
    background: "#fff8ec",
    minHeight: "100vh",
    padding: "20px 10px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    maxWidth: "760px",
    margin: "auto",
    padding: "20px",
    background: "#fff",
    borderRadius: "15px",
    boxShadow: "0 2px 12px #ddd",
  },
  back: {
    display: "block",
    color: "#8f1d1d",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  photo: {
    width: "100%",
    maxHeight: "450px",
    objectFit: "cover",
    borderRadius: "12px",
  },
  badge: {
    display: "inline-block",
    background: "#c62828",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    marginTop: "12px",
  },
  heading: {
    color: "#4a0d0d",
    fontSize: "26px",
  },
  meta: {
    color: "#805000",
    lineHeight: 1.8,
    fontWeight: "bold",
  },
  details: {
    whiteSpace: "pre-wrap",
    lineHeight: 1.8,
    color: "#333",
  },
  buttons: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "15px",
  },
  button: {
    color: "white",
    border: "none",
    padding: "12px 15px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
