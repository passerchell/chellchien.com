import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// 新增頁面時補在這裡；筆記把 draft 改成 false 後會自動出現
const pages = ['/', '/projects/budget-assistant/', '/studio/'];

export const GET: APIRoute = async ({ site }) => {
  const notes = await getCollection('notes', ({ data }) => !data.draft);
  const paths = [...pages, ...(notes.length ? ['/notes/'] : []), ...notes.map((n) => `/notes/${n.id}/`)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
