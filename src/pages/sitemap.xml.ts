import type { APIRoute } from 'astro';
import { yollar, type Dil } from '../i18n/metin';

export const GET: APIRoute = ({ site }) => {
  const tam = (yol: string) => new URL(yol, site).href;
  const adresler = Object.values(yollar).flatMap((yol) => {
    const diller = (['tr', 'en'] as Dil[]).map((d) => `<xhtml:link rel="alternate" hreflang="${d}" href="${tam(yol[d])}"/>`).join('');
    return (['tr', 'en'] as Dil[]).map((d) => `  <url><loc>${tam(yol[d])}</loc>${diller}</url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${adresler.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
