import type { APIRoute } from 'astro';
import { isProductionSite } from '../data/seo';
import { withBase } from '../lib/paths';

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Meta-ExternalAgent',
  'Amazonbot',
  'DuckAssistBot',
  'Bytespider',
];

/**
 * robots.txt — open to all search and AI crawlers on the production host (cozm.in),
 * with Content-Signal and sitemap; closed everywhere else (staging/preview builds)
 * so a preview can't be indexed alongside the real site. Pages also carry a matching
 * robots meta.
 */
export const GET: APIRoute = ({ site }) => {
  const body = isProductionSite(site)
    ? [
        'User-agent: *',
        'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
        'Allow: /',
        '',
        ...AI_CRAWLERS.map((bot) => `User-agent: ${bot}`),
        'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
        'Allow: /',
        '',
        `Sitemap: ${new URL(withBase('/sitemap-index.xml'), site).href}`,
        '',
      ].join('\n')
    : 'User-agent: *\nDisallow: /\n';

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
