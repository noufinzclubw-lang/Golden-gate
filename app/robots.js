import { abs } from '@/lib/site';
export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      // Reputable AI / answer-engine crawlers explicitly allowed
      ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'].map((u) => ({ userAgent: u, allow: '/', disallow: ['/api/'] })),
    ],
    sitemap: abs('/sitemap.xml'), host: abs('/'),
  };
}
