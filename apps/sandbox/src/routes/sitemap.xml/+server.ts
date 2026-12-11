import { generateSitemapXml } from '@ui/seo';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => {
  const xml = generateSitemapXml([
    { url: 'https://example.com/', changefreq: 'weekly', priority: 1.0 },
    { url: 'https://example.com/cms-demo', changefreq: 'weekly', priority: 0.8 }
  ]);

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' }
  });
};
