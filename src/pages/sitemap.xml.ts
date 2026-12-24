// A list of the site's pages for search engines. Add a line here when you add a page.
const pages = ['/', '/motorcycle-maintenance/', '/motorcycle-maintenance/help/', '/motorcycle-maintenance/privacy/', '/my-eos/', '/my-eos/privacy/'];

export function GET() {
  const site = 'https://craig.hentys.uk';
  const urls = pages.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
