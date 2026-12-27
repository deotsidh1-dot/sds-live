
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
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = await getNews(id);

  if (!post) {
    return {
      title: "SDS LIVE News",
      description: "Read religious news on SDS LIVE.",
    };
  }

  const description = (post.details || post.headline || "")
    .replace(/\s+/g, " ")
    .slice(0, 160);

  const image =
    typeof post.photo === "string" &&
    post.photo.startsWith("https://")
      ? post.photo
      : typeof post.photo === "string" &&
        post.photo.startsWith("http://")
      ? post.photo
      : null;

  return {
    title: `${post.headline} | SDS LIVE`,
    description,
    alternates: {
      canonical: `${SITE_URL}/news/${id}`,
    },
    openGraph: {
      title: post.headline,
      description,
      url: `${SITE_URL}/news/${id}`,
      siteName: "SDS LIVE",
      type: "article",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: post.headline,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function SingleNewsPage({ params }) {
  const { id } = await params;

  return <NewsDetailsClient id={id} />;
}
