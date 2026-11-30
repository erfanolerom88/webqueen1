export interface RobotsRule {
  userAgent: string;
  allow?: string[];
  disallow?: string[];
}

export interface RobotsConfig {
  rules?: RobotsRule[];
  sitemapUrl?: string;
}

/**
 * Generates a robots.txt string.
 * Call this from a SvelteKit `src/routes/robots.txt/+server.ts` endpoint.
 */
export function generateRobotsTxt(config: RobotsConfig = {}): string {
  const rules = config.rules ?? [{ userAgent: '*', allow: ['/'] }];
  const lines: string[] = [];

  for (const rule of rules) {
    lines.push(`User-agent: ${rule.userAgent}`);
    for (const path of rule.allow ?? []) {
      lines.push(`Allow: ${path}`);
    }
    for (const path of rule.disallow ?? []) {
      lines.push(`Disallow: ${path}`);
    }
    lines.push('');
  }

  if (config.sitemapUrl) {
    lines.push(`Sitemap: ${config.sitemapUrl}`);
  }

  return `${lines.join('\n').trim()}\n`;
}
