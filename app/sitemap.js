
const SITE_URL = "https://www.sidhnathdesewadar.com";

export const dynamic = "force-dynamic";

function getDate(value) {
  if (!value) return new Date();

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

export default async function sitemap() {
  const pages = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/news`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  try {
    const res = await fetch(`${SITE_URL}/api/news`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      const posts = Array.isArray(data.posts) ? data.posts : [];

      const newsPages = posts
        .filter((post) => post.id)
        .map((post) => ({
          url: `${SITE_URL}/news/${encodeURIComponent(post.id)}`,
          lastModified: getDate(
            post.updated_at || post.created_at || post.programme_date
          ),
          changeFrequency: "weekly",
          priority: 0.8,
        }));

      return [...pages, ...newsPages];
    }
  } catch (error) {
    console.error("Sitemap news error:", error);
  }

  return pages;
}
