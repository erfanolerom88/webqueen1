import { generateRobotsTxt } from '@ui/seo';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => {
  const txt = generateRobotsTxt({
    rules: [{ userAgent: '*', allow: ['/'] }],
    sitemapUrl: 'https://example.com/sitemap.xml'
  });

  return new Response(txt, {
    headers: { 'Content-Type': 'text/plain' }
  });
};
