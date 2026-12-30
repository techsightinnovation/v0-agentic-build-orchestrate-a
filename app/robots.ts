import type { MetadataRoute } from 'next'

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'PerplexityBot',
  'Google-Extended',
  'Bingbot',
  'Googlebot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: [] },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/', disallow: [] as string[] })),
    ],
    sitemap: 'https://www.techsightinnovation.com/sitemap.xml',
  }
}
