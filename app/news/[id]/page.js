
import NewsDetailsClient from "./NewsDetailsClient";

const SITE_URL = "https://www.sidhnathdesewadar.com";

async function getNews(id) {
  try {
    const res = await fetch(
      `${SITE_URL}/api/news?id=${encodeURIComponent(id)}`,
      { cache: "no-store" }
    );

    if (!res.ok) return null;

    const data = await res.json();
    return data.post || null;
  } catch (error) {
    console.error("News metadata error:", error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = await getNews(id);

  const pageUrl = `${SITE_URL}/news/${encodeURIComponent(id)}`;

  if (!post) {
    return {
      metadataBase: new URL(SITE_URL),
      title: "SDS LIVE Religious News",
      description: "ਪੰਜਾਬ ਦੀਆਂ ਧਾਰਮਿਕ ਖ਼ਬਰਾਂ ਪੜ੍ਹੋ — SDS LIVE.",
      openGraph: {
        title: "SDS LIVE Religious News",
        description: "ਪੰਜਾਬ ਦੀਆਂ ਧਾਰਮਿਕ ਖ਼ਬਰਾਂ ਪੜ੍ਹੋ — SDS LIVE.",
        url: pageUrl,
        siteName: "SDS LIVE",
        type: "article",
      },
    };
  }

  const title = `${post.headline || "Religious News"} | SDS LIVE`;
  const description =
    "SDS LIVE ਦੀ ਪੂਰੀ ਧਾਰਮਿਕ ਖ਼ਬਰ ਪੜ੍ਹਨ ਲਈ ਲਿੰਕ ਖੋਲ੍ਹੋ।";

  const image =
    typeof post.photo === "string" &&
    /^https?:\/\//i.test(post.photo)
      ? post.photo
      : null;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: post.headline || title,
      description,
      url: pageUrl,
      siteName: "SDS LIVE",
      type: "article",
      ...(image
        ? {
            images: [
              {
                url: image,
                width: 1200,
                height: 630,
                alt: post.headline || "SDS LIVE News",
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function SingleNewsPage({ params }) {
  const { id } = await params;

  return <NewsDetailsClient id={id} />;
}
