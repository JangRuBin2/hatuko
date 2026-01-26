import { GetServerSideProps } from "next";

const SITE_URL = "https://hatuko.co.kr";

function generateSiteMap(lessons: string[]) {
  const locales = ["en", "ko", "ja", "zh-CN", "zh-TW", "es"];

  const staticPages = [
    "",
    "/login",
    "/dashboard",
    "/lessons",
    "/vocabulary",
    "/flashcards",
    "/tutor",
    "/support",
    "/profile",
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${staticPages
    .map((page) => {
      return `
  <url>
    <loc>${SITE_URL}${page}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${page === "" ? "daily" : "weekly"}</changefreq>
    <priority>${page === "" ? "1.0" : "0.8"}</priority>
    ${locales
      .map(
        (locale) =>
          `<xhtml:link rel="alternate" hreflang="${locale}" href="${SITE_URL}/${locale}${page}" />`
      )
      .join("\n    ")}
  </url>`;
    })
    .join("")}
  ${lessons
    .map((lessonId) => {
      return `
  <url>
    <loc>${SITE_URL}/lessons/${lessonId}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
    })
    .join("")}
</urlset>`;
}

function SiteMap() {
  // Empty component - getServerSideProps handles the response
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  // Fetch lesson IDs dynamically if needed
  // For now, use static lesson IDs 1-12
  const lessons = Array.from({ length: 12 }, (_, i) => String(i + 1));

  const sitemap = generateSiteMap(lessons);

  res.setHeader("Content-Type", "text/xml");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};

export default SiteMap;
